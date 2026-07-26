-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS Table
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    email TEXT,
    avatar_url TEXT,
    role TEXT DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    streak INTEGER DEFAULT 0,
    total_points INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. PROFILES Table
CREATE TABLE public.profiles (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    bio TEXT DEFAULT '',
    github TEXT DEFAULT '',
    linkedin TEXT DEFAULT '',
    website TEXT DEFAULT '',
    learning_goal TEXT DEFAULT '',
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. COURSES Table
CREATE TABLE public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    thumbnail TEXT,
    difficulty TEXT DEFAULT 'beginner' CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
    estimated_hours NUMERIC DEFAULT 0,
    "order" INTEGER DEFAULT 0,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. MODULES Table
CREATE TABLE public.modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. LESSONS Table
CREATE TABLE public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID REFERENCES public.modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT NOT NULL,
    markdown_content TEXT NOT NULL,
    reading_time INTEGER DEFAULT 0,
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (module_id, slug)
);

-- 6. EXAMPLES Table
CREATE TABLE public.examples (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    explanation TEXT,
    language TEXT DEFAULT 'javascript',
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. QUIZZES Table
CREATE TABLE public.quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. QUESTIONS Table
CREATE TABLE public.questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES public.quizzes(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    answer CHAR(1) NOT NULL CHECK (answer IN ('A', 'B', 'C', 'D')),
    explanation TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 9. CODING CHALLENGES Table
CREATE TABLE public.coding_challenges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    starter_code TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    hints TEXT[] DEFAULT '{}',
    solution TEXT NOT NULL,
    difficulty TEXT DEFAULT 'easy' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 10. PROJECTS Table
CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    difficulty TEXT DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
    github_url TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 11. ENROLLMENTS Table
CREATE TABLE public.enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    progress NUMERIC DEFAULT 0.0 CHECK (progress >= 0.0 AND progress <= 100.0),
    completed BOOLEAN DEFAULT false,
    enrolled_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (user_id, course_id)
);

-- 12. LESSON PROGRESS Table
CREATE TABLE public.lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT true,
    completed_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (user_id, lesson_id)
);

-- 13. BOOKMARKS Table
CREATE TABLE public.bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (user_id, lesson_id)
);

-- 14. CERTIFICATES Table
CREATE TABLE public.certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    certificate_id TEXT UNIQUE NOT NULL,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    issued_at TIMESTAMPTZ DEFAULT now(),
    pdf_url TEXT,
    qr_code TEXT,
    UNIQUE (user_id, course_id)
);

-- 15. ACHIEVEMENTS Table
CREATE TABLE public.achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT UNIQUE NOT NULL,
    icon TEXT NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 16. USER ACHIEVEMENTS Table
CREATE TABLE public.user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    achievement_id UUID REFERENCES public.achievements(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    earned_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (user_id, achievement_id)
);

-- 17. NOTIFICATIONS Table
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- ==========================================
-- Triggers and Functions
-- ==========================================

-- A. Auto-populate users & profiles on auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, full_name, email, avatar_url, role)
    VALUES (
        new.id,
        COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
        new.email,
        COALESCE(new.raw_user_meta_data->>'avatar_url', ''),
        'student'
    );

    INSERT INTO public.profiles (user_id)
    VALUES (new.id);

    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- B. Auto-update enrollment progress
CREATE OR REPLACE FUNCTION public.calculate_enrollment_progress()
RETURNS TRIGGER AS $$
DECLARE
    v_course_id UUID;
    v_total_lessons INTEGER;
    v_completed_lessons INTEGER;
    v_progress NUMERIC;
BEGIN
    -- Determine the course_id for the lesson completed/uncompleted
    SELECT m.course_id INTO v_course_id
    FROM public.lessons l
    JOIN public.modules m ON l.module_id = m.id
    WHERE l.id = COALESCE(new.lesson_id, old.lesson_id);

    -- Get total lessons count for this course
    SELECT count(l.id) INTO v_total_lessons
    FROM public.lessons l
    JOIN public.modules m ON l.module_id = m.id
    WHERE m.course_id = v_course_id;

    IF v_total_lessons = 0 THEN
        RETURN new;
    END IF;

    -- Get completed lessons count by the user
    SELECT count(lp.id) INTO v_completed_lessons
    FROM public.lesson_progress lp
    JOIN public.lessons l ON lp.lesson_id = l.id
    JOIN public.modules m ON l.module_id = m.id
    WHERE m.course_id = v_course_id
      AND lp.user_id = COALESCE(new.user_id, old.user_id)
      AND lp.completed = true;

    v_progress := ROUND((v_completed_lessons::NUMERIC / v_total_lessons::NUMERIC) * 100, 2);

    -- Insert or Update Enrollment
    INSERT INTO public.enrollments (user_id, course_id, progress, completed)
    VALUES (COALESCE(new.user_id, old.user_id), v_course_id, v_progress, (v_progress = 100.0))
    ON CONFLICT (user_id, course_id)
    DO UPDATE SET 
        progress = EXCLUDED.progress,
        completed = (EXCLUDED.progress = 100.0);

    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_lesson_progress_change
    AFTER INSERT OR UPDATE OR DELETE ON public.lesson_progress
    FOR EACH ROW EXECUTE FUNCTION public.calculate_enrollment_progress();

-- ==========================================
-- Row Level Security (RLS)
-- ==========================================

-- Enable RLS on all public tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.examples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coding_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Helper Function to check if user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.users
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. Users policies
CREATE POLICY "Public users can view all users" ON public.users FOR SELECT USING (true);
CREATE POLICY "Users can update their own data" ON public.users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can do everything on users" ON public.users FOR ALL USING (public.is_admin());

-- 2. Profiles policies
CREATE POLICY "Public profiles can be viewed by all" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

-- 3. Courses policies
CREATE POLICY "Published courses visible to everyone" ON public.courses FOR SELECT USING (status = 'published' OR public.is_admin());
CREATE POLICY "Admins have full access to courses" ON public.courses FOR ALL USING (public.is_admin());

-- 4. Modules policies
CREATE POLICY "Modules visible to everyone" ON public.modules FOR SELECT USING (true);
CREATE POLICY "Admins have full access to modules" ON public.modules FOR ALL USING (public.is_admin());

-- 5. Lessons policies
CREATE POLICY "Lessons visible to everyone" ON public.lessons FOR SELECT USING (true);
CREATE POLICY "Admins have full access to lessons" ON public.lessons FOR ALL USING (public.is_admin());

-- 6. Examples policies
CREATE POLICY "Examples visible to everyone" ON public.examples FOR SELECT USING (true);
CREATE POLICY "Admins have full access to examples" ON public.examples FOR ALL USING (public.is_admin());

-- 7. Quizzes policies
CREATE POLICY "Quizzes visible to everyone" ON public.quizzes FOR SELECT USING (true);
CREATE POLICY "Admins have full access to quizzes" ON public.quizzes FOR ALL USING (public.is_admin());

-- 8. Questions policies
CREATE POLICY "Questions visible to authenticated users" ON public.questions FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins have full access to questions" ON public.questions FOR ALL USING (public.is_admin());

-- 9. Coding Challenges policies
CREATE POLICY "Coding challenges visible to everyone" ON public.coding_challenges FOR SELECT USING (true);
CREATE POLICY "Admins have full access to coding challenges" ON public.coding_challenges FOR ALL USING (public.is_admin());

-- 10. Projects policies
CREATE POLICY "Projects visible to everyone" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Admins have full access to projects" ON public.projects FOR ALL USING (public.is_admin());

-- 11. Enrollments policies
CREATE POLICY "Users can view their own enrollments" ON public.enrollments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own enrollments" ON public.enrollments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own enrollments" ON public.enrollments FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins have full access to enrollments" ON public.enrollments FOR ALL USING (public.is_admin());

-- 12. Lesson Progress policies
CREATE POLICY "Users can view their own lesson progress" ON public.lesson_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert/update their own lesson progress" ON public.lesson_progress FOR ALL USING (auth.uid() = user_id);

-- 13. Bookmarks policies
CREATE POLICY "Users can view their own bookmarks" ON public.bookmarks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert/delete their own bookmarks" ON public.bookmarks FOR ALL USING (auth.uid() = user_id);

-- 14. Certificates policies
CREATE POLICY "Certificates visible to everyone" ON public.certificates FOR SELECT USING (true);
CREATE POLICY "Admins or System service role can manage certificates" ON public.certificates FOR ALL USING (public.is_admin() OR auth.uid() = user_id);

-- 15. Achievements policies
CREATE POLICY "Achievements visible to everyone" ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Admins have full access to achievements" ON public.achievements FOR ALL USING (public.is_admin());

-- 16. User Achievements policies
CREATE POLICY "User achievements visible to everyone" ON public.user_achievements FOR SELECT USING (true);
CREATE POLICY "Users can view/insert their own achievements" ON public.user_achievements FOR ALL USING (auth.uid() = user_id);

-- 17. Notifications policies
CREATE POLICY "Users can view their own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update (mark as read) their own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can insert notifications" ON public.notifications FOR INSERT WITH CHECK (public.is_admin());
