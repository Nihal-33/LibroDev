import fs from 'fs';
import path from 'path';
import { coursesData } from '../lib/courses-data';

function escapeSql(str: string): string {
  return str.replace(/'/g, "''");
}

function generateSql() {
  const sqlLines: string[] = [];

  // Clear existing items (since we already dropped and recreated them, but ON CONFLICT will keep it safe)
  sqlLines.push('-- Seed Modules and Lessons from courses-data.ts');
  sqlLines.push('TRUNCATE public.lessons CASCADE;');
  sqlLines.push('TRUNCATE public.modules CASCADE;');
  sqlLines.push('');

  for (const course of coursesData) {
    if (course.status !== 'published') continue;
    sqlLines.push(`-- Modules and Lessons for course: ${course.title} (${course.id})`);

    // Insert modules
    for (let mIdx = 0; mIdx < course.modules.length; mIdx++) {
      const mod = course.modules[mIdx];
      sqlLines.push(
        `INSERT INTO public.modules (id, course_id, title, "order") ` +
        `VALUES ('${mod.id}', '${course.id}', '${escapeSql(mod.title)}', ${mIdx + 1}) ` +
        `ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, "order" = EXCLUDED."order";`
      );

      // Insert lessons
      for (let lIdx = 0; lIdx < mod.lessons.length; lIdx++) {
        const les = mod.lessons[lIdx];
        sqlLines.push(
          `INSERT INTO public.lessons (id, module_id, title, slug, markdown_content, reading_time, "order") ` +
          `VALUES ('${les.id}', '${mod.id}', '${escapeSql(les.title)}', '${les.slug}', '${escapeSql(les.markdownContent)}', ${les.readingTime || 8}, ${lIdx + 1}) ` +
          `ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, slug = EXCLUDED.slug, markdown_content = EXCLUDED.markdown_content, reading_time = EXCLUDED.reading_time, "order" = EXCLUDED."order";`
        );
      }
    }
    sqlLines.push('');
  }

  const outputPath = path.join(__dirname, '../../supabase/seed_lessons.sql');
  fs.writeFileSync(outputPath, sqlLines.join('\n'), 'utf-8');
  console.log(`Successfully generated SQL seed file: ${outputPath}`);
}

generateSql();
