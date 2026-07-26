'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { 
  Shield, Users, BookOpen, Activity, Award, ShieldAlert, 
  Search, ExternalLink, Calendar, GraduationCap, ChevronRight, CheckCircle, Clock 
} from 'lucide-react';
import { coursesData, Course } from '@/lib/courses-data';

interface AdminUser {
  id: string;
  full_name: string;
  email: string;
  role: string;
  streak: number;
  total_points: number;
  level: number;
  created_at: string;
}

interface AdminEnrollment {
  id: string;
  user_id: string;
  course_id: string;
  progress: number;
  completed: boolean;
  enrolled_at: string;
  // mapped properties
  userEmail?: string;
  userFullName?: string;
  courseTitle?: string;
}

export default function AdminPanelPage() {
  const router = useRouter();
  const supabase = createClient();
  
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  
  const [activeTab, setActiveTab] = useState<'analytics' | 'users' | 'enrollments' | 'courses'>('analytics');
  
  // Data lists
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [enrollments, setEnrollments] = useState<AdminEnrollment[]>([]);
  const [dbCourses, setDbCourses] = useState<Course[]>(coursesData);
  
  // Search states
  const [userQuery, setUserQuery] = useState('');
  const [enrollQuery, setEnrollQuery] = useState('');

  useEffect(() => {
    async function checkAuthAndLoadData() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session?.user) {
          setIsAdmin(false);
          setLoading(false);
          return;
        }

        const email = session.user.email || '';
        setCurrentUserEmail(email);

        // Access Rule: Only aman@gmail.com can enter the admin panel
        if (email !== 'aman@gmail.com') {
          setIsAdmin(false);
          setLoading(false);
          return;
        }

        // Verify role in public.users to double-secure
        const { data: dbUser } = await supabase
          .from('users')
          .select('role')
          .eq('id', session.user.id)
          .maybeSingle();

        if (!dbUser || dbUser.role !== 'admin') {
          setIsAdmin(false);
          setLoading(false);
          return;
        }

        setIsAdmin(true);

        // Fetch registered users
        const { data: usersList } = await supabase
          .from('users')
          .select('*')
          .order('created_at', { ascending: false });
        
        // Fetch enrollments
        const { data: enrollList } = await supabase
          .from('enrollments')
          .select('*')
          .order('enrolled_at', { ascending: false });

        // Map enrollments with user details and courses
        const mappedEnrollments: AdminEnrollment[] = (enrollList || []).map((e: any) => {
          const userMatch = (usersList || []).find((u: any) => u.id === e.user_id);
          const courseMatch = coursesData.find(c => c.id === e.course_id || c.slug === e.course_id);
          return {
            ...e,
            userEmail: userMatch?.email || 'Unknown student',
            userFullName: userMatch?.full_name || 'Active Student',
            courseTitle: courseMatch?.title || 'Unknown Syllabus'
          };
        });

        if (usersList) setUsers(usersList);
        if (enrollList) setEnrollments(mappedEnrollments);

      } catch (err) {
        console.error('Admin panel loading error:', err);
      } finally {
        setLoading(false);
      }
    }

    checkAuthAndLoadData();
  }, [supabase]);

  // Calculations
  const totalUsers = users.length;
  const totalEnrollments = enrollments.length;
  const avgProgress = totalEnrollments > 0
    ? Math.round(enrollments.reduce((sum, e) => sum + Number(e.progress), 0) / totalEnrollments)
    : 0;
  const activeStreaksCount = users.filter(u => u.streak > 0).length;

  // Filters
  const filteredUsers = users.filter(u => 
    (u.full_name || '').toLowerCase().includes(userQuery.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(userQuery.toLowerCase())
  );

  const filteredEnrollments = enrollments.filter(e => 
    (e.userEmail || '').toLowerCase().includes(enrollQuery.toLowerCase()) ||
    (e.courseTitle || '').toLowerCase().includes(enrollQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] bg-background space-y-4">
        <div className="relative w-16 h-16">
          <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full animate-pulse" />
          <div className="absolute top-0 left-0 w-full h-full border-4 border-t-primary rounded-full animate-spin" />
        </div>
        <p className="text-sm font-semibold text-muted tracking-wide">Validating admin privileges...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[75vh] px-4 bg-gradient-to-b from-background to-card">
        <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl p-8 text-center space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center text-danger">
            <ShieldAlert className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-bold text-text">Access Denied</h2>
            <p className="text-sm text-muted">
              The admin panel is locked and only accessible by authorized administrators.
            </p>
          </div>
          <div className="p-4 bg-background border border-border rounded-xl text-left space-y-1.5 text-xs text-muted">
            <p className="font-semibold text-text">Authorized Credentials:</p>
            <p>Email: <span className="font-mono text-text text-primary">aman@gmail.com</span></p>
            <p>Password: <span className="font-mono text-text text-primary">321@aman</span></p>
          </div>
          <div className="pt-2 flex gap-4">
            <Link
              href="/login"
              className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white font-bold text-sm rounded-xl shadow transition-colors flex items-center justify-center"
            >
              Sign In
            </Link>
            <Link
              href="/"
              className="flex-1 py-2.5 border border-border bg-card hover:bg-black/5 dark:hover:bg-white/5 text-text font-bold text-sm rounded-xl transition-colors flex items-center justify-center"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-background text-text min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card border border-border p-6 rounded-2xl shadow-sm">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Shield className="h-3.5 w-3.5" />
              <span>LibroDev Admin Suite</span>
            </div>
            <h1 className="font-heading text-2xl md:text-3xl font-extrabold text-text">Control Center</h1>
            <p className="text-sm text-muted">
              Monitoring system metrics, user growth, and courses enrollment.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-background border border-border px-4 py-2.5 rounded-xl">
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
              A
            </div>
            <div>
              <p className="text-xs font-bold text-text">Aman (Admin)</p>
              <p className="text-[10px] text-muted font-mono">{currentUserEmail}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Stat 1: Total Users */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Total Registered Users</p>
              <h3 className="font-heading text-3xl font-extrabold text-text">{totalUsers}</h3>
              <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5">
                ● Live Database Count
              </p>
            </div>
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Users className="h-6 w-6" />
            </div>
          </div>

          {/* Stat 2: Total Enrollments */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Course Enrollments</p>
              <h3 className="font-heading text-3xl font-extrabold text-text">{totalEnrollments}</h3>
              <p className="text-[10px] text-emerald-500 font-semibold flex items-center gap-0.5">
                ● Active Progress Tracks
              </p>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
              <BookOpen className="h-6 w-6" />
            </div>
          </div>

          {/* Stat 3: Avg Progress */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Average Progress</p>
              <h3 className="font-heading text-3xl font-extrabold text-text">{avgProgress}%</h3>
              <p className="text-[10px] text-muted">Across all enrollee tracks</p>
            </div>
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
              <Activity className="h-6 w-6" />
            </div>
          </div>

          {/* Stat 4: Active Streaks */}
          <div className="bg-card border border-border p-6 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Active Streaks</p>
              <h3 className="font-heading text-3xl font-extrabold text-text">{activeStreaksCount}</h3>
              <p className="text-[10px] text-muted">Students learning daily</p>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-500">
              <Award className="h-6 w-6" />
            </div>
          </div>

        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-border gap-2 overflow-x-auto pb-px">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <Activity className="h-4 w-4" />
            <span>Overview & Stats</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'users'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Registered Users ({totalUsers})</span>
          </button>
          <button
            onClick={() => setActiveTab('enrollments')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'enrollments'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Course Enrollments ({totalEnrollments})</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`py-3 px-4 font-heading text-sm font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'courses'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted hover:text-text'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Courses Catalog ({dbCourses.length})</span>
          </button>
        </div>

        {/* Tab Canvas Content */}
        <div className="bg-card border border-border rounded-2xl shadow-sm p-6 overflow-hidden">
          
          {/* Tab 1: Overview & Analytics */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="font-heading text-lg font-bold text-text">Overview & Analytics</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* System Summary */}
                <div className="space-y-4 bg-background border border-border p-6 rounded-2xl">
                  <h3 className="font-heading text-sm font-bold text-text uppercase tracking-wider">System Summary</h3>
                  <div className="space-y-3.5 text-sm">
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Database Engine</span>
                      <span className="font-mono font-semibold">PostgreSQL (Supabase)</span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Total Registered Accounts</span>
                      <span className="font-semibold text-text">{totalUsers}</span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Total Course Syllabus Registries</span>
                      <span className="font-semibold text-text">{totalEnrollments}</span>
                    </div>
                    <div className="flex justify-between border-b border-border pb-2.5">
                      <span className="text-muted">Global Course Chapters Seeded</span>
                      <span className="font-semibold text-text">6 Courses (124 Chapters)</span>
                    </div>
                    <div className="flex justify-between pt-1">
                      <span className="text-muted">Admin Restriction Role</span>
                      <span className="text-emerald-500 font-bold flex items-center gap-1">
                        <CheckCircle className="h-3.5 w-3.5" /> Enforced (aman@gmail.com)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Course Enrollments Distribution */}
                <div className="space-y-4 bg-background border border-border p-6 rounded-2xl">
                  <h3 className="font-heading text-sm font-bold text-text uppercase tracking-wider">Enrollments per Course</h3>
                  <div className="space-y-3">
                    {dbCourses.map(course => {
                      const count = enrollments.filter(e => e.course_id === course.id || e.course_id === course.slug).length;
                      const percentage = totalEnrollments > 0 ? Math.round((count / totalEnrollments) * 100) : 0;
                      return (
                        <div key={course.id} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-text">{course.title}</span>
                            <span className="text-muted">{count} enrollments ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-card border border-border h-2 rounded-full overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: `${percentage}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Users List */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="font-heading text-lg font-bold text-text">Registered Accounts</h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {filteredUsers.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Streak</th>
                        <th className="py-3 px-4">Points</th>
                        <th className="py-3 px-4">Level</th>
                        <th className="py-3 px-4">Registered At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-background/40 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-text">{user.full_name || 'Student Account'}</td>
                          <td className="py-3.5 px-4 text-muted font-mono">{user.email}</td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                              user.role === 'admin' 
                                ? 'bg-purple-500/10 text-purple-500' 
                                : 'bg-primary/10 text-primary'
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-text font-semibold">{user.streak} days</td>
                          <td className="py-3.5 px-4 text-text font-mono font-semibold">{user.total_points || 0} pts</td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 bg-background border border-border rounded-md text-xs font-semibold text-muted">
                              Lvl {user.level || 1}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-muted text-xs">
                            {new Date(user.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-12 text-center text-muted">
                  No registered accounts matched your search query.
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Enrollments List */}
          {activeTab === 'enrollments' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="font-heading text-lg font-bold text-text">Syllabus Course Enrollments</h2>
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                  <input
                    type="text"
                    placeholder="Search by email or course..."
                    value={enrollQuery}
                    onChange={(e) => setEnrollQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {filteredEnrollments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border text-muted font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Student Email</th>
                        <th className="py-3 px-4">Course Name</th>
                        <th className="py-3 px-4">Syllabus Completion</th>
                        <th className="py-3 px-4">Progress %</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Enrolled Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {filteredEnrollments.map((e) => (
                        <tr key={e.id} className="hover:bg-background/40 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-text">{e.userEmail}</td>
                          <td className="py-3.5 px-4 font-bold text-text">{e.courseTitle}</td>
                          <td className="py-3.5 px-4">
                            <div className="w-36 bg-background border border-border h-2 rounded-full overflow-hidden">
                              <div className="bg-primary h-full rounded-full" style={{ width: `${e.progress}%` }} />
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono font-semibold text-text">{e.progress}%</td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              e.completed 
                                ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' 
                                : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                            }`}>
                              {e.completed ? 'COMPLETED' : 'IN PROGRESS'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-muted text-xs">
                            {new Date(e.enrolled_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-12 text-center text-muted">
                  No active enrollments matched your search query.
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Courses Catalog */}
          {activeTab === 'courses' && (
            <div className="space-y-4">
              <h2 className="font-heading text-lg font-bold text-text">LibroDev Course Syllabus Catalog</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dbCourses.map((c) => {
                  const chaptersCount = c.modules.reduce((sum, m) => sum + m.lessons.length, 0);
                  return (
                    <div key={c.id} className="bg-background border border-border p-6 rounded-2xl flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 bg-primary/10 text-primary rounded-full">
                            {c.difficulty}
                          </span>
                          <span className="text-xs text-muted flex items-center gap-1 font-semibold">
                            <Clock className="h-3.5 w-3.5" /> {c.estimatedHours}h
                          </span>
                        </div>
                        <h3 className="font-heading text-md font-bold text-text">{c.title}</h3>
                        <p className="text-xs text-muted line-clamp-2">{c.description}</p>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-border/60">
                        <span className="text-xs font-semibold text-muted">
                          {c.modules.length} Modules • {chaptersCount} Chapters
                        </span>
                        <Link
                          href={`/courses/${c.slug}`}
                          className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary-hover font-bold"
                        >
                          <span>Syllabus View</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
