import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCoursesData, getPrerequisiteChain, type Course, type MajorId } from "@/lib/data";
import { getIsStudyPlan } from "@/lib/is-study-plan";
import { getMajorElectiveGroups } from "@/lib/major-electives";
import { ThemeToggle } from "@/components/theme-toggle";
import { PrerequisiteTag } from "@/components/ui/prerequisite-tag";
import { MajorDropdown } from "@/components/ui/major-dropdown";
import { ElectiveInfo } from "@/components/ui/elective-info";
import { CourseDescription } from "@/components/ui/course-description";
import { CompactCourses, CompactCoursesButton } from "@/components/ui/compact-courses";
import { ArrowLeft, Clock, Tag, Cpu, Database, Brain, ChartLineUp, DesktopTower, Star } from "@phosphor-icons/react/dist/ssr";

const majorIcons: Record<string, React.ElementType> = {
  Computer_Science: Cpu,
  Information_Systems: Database,
  Artificial_Intelligence: Brain,
  Decision_Support_and_Operations_Research: ChartLineUp,
  Information_Technology: DesktopTower,
};

function CourseList({ courses, early, heading: Heading = "h3" }: {
  courses: Course[];
  early?: string[];
  heading?: "h3" | "h4";
}) {
  return (
    <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1fr' }}>
      {courses.map((course) => (
        <div key={course.code} style={{
          background: 'var(--card-bg-outer)',
          border: '1px solid var(--card-border-outer)',
          borderRadius: '1rem',
          padding: '1.5rem',
          backdropFilter: 'blur(12px)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--foreground)' }}>{course.code}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', opacity: 0.7, background: 'rgba(128,128,128,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                  <Clock size={14} /> {course.credit_hours} Credits
                </span>
                {course.type && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', opacity: 0.7, background: 'rgba(128,128,128,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                    <Tag size={14} /> {course.type}
                  </span>
                )}
              </div>
              <Heading style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>{course.name}</Heading>
              {early?.includes(course.code) && <p className="course-early">May be available</p>}
            </div>
          </div>

          <CourseDescription course={course} collapsible>
            {course.prerequisites && course.prerequisites.length > 0 && (
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed var(--card-border-outer)', fontSize: '0.875rem' }}>
                <span style={{ fontWeight: 600, opacity: 0.7 }}>Prerequisites:</span>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  {course.prerequisites.map((prereq: string) => {
                    const chain = getPrerequisiteChain(prereq);
                    return <PrerequisiteTag key={prereq} code={prereq} chain={chain} />;
                  })}
                </div>
              </div>
            )}
          </CourseDescription>
        </div>
      ))}
    </div>
  );
}

function CourseCategory({ title, credits, children }: {
  title: "Mandatory Courses" | "Elective Courses" | "Field Training" | "Graduation Project";
  credits: number;
  children: React.ReactNode;
}) {
  return (
    <section className="course-section">
      <div className="course-section-heading">
        <h2>{title}{title === "Elective Courses" && <ElectiveInfo creditHours={credits} />}</h2>
        <span>{credits} Credits</span>
      </div>
      {children}
    </section>
  );
}

function CourseGroupHeading({ title, detail }: { title: string; detail: string }) {
  return (
    <h3 className="course-group-heading">
      <span>{title}</span>
      <span className="course-group-meta">{detail}</span>
    </h3>
  );
}

export default async function MajorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { majors } = getCoursesData();
  if (!Object.hasOwn(majors, id)) notFound();

  const majorData = majors[id as MajorId];
  const requirements = majorData.major_requirements;
  const mandatory = requirements.applied_sciences_mandatory ?? requirements.mandatory;
  const calculatedTotalCredits = Object.values(requirements).reduce<number>(
    (total, section) => total + (typeof section === "object" && section ? section.credit_hours : 0),
    0,
  );
  const plan = id === "Information_Systems" ? getIsStudyPlan() : undefined;
  const electiveGroups = getMajorElectiveGroups(id as MajorId, plan);

  return (
    <main style={{ minHeight: '100dvh', position: 'relative' }}>
      <CompactCourses>
        <nav className="major-nav">
          <div className="container major-nav-layout">
            <div className="major-nav-left">
              <Link href="/" className="major-nav-pill">
                <ArrowLeft size={16} aria-hidden="true" />
                Home
              </Link>
              <a
                href="https://github.com/zzokm/fcai-course-explorer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Star on GitHub"
                className="major-nav-pill"
              >
                <Star weight="fill" size={14} color="#eab308" aria-hidden="true" />
                <span className="major-nav-github-label">GitHub</span>
              </a>
            </div>
            <div className="major-nav-dropdown">
              <MajorDropdown currentId={id} />
            </div>
            <div className="major-nav-right">
              <CompactCoursesButton />
              <ThemeToggle style={{ position: 'relative', top: 'auto', right: 'auto', flexShrink: 0 }} />
            </div>
          </div>
        </nav>

        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem', maxWidth: '900px' }}>
          <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--card-bg-outer)', padding: '1rem', borderRadius: '1.5rem', marginBottom: '1.5rem', color: 'var(--foreground)' }}>
              {majorIcons[id] && React.createElement(majorIcons[id], { size: 48, weight: "light" })}
            </div>
            <h1 style={{ marginBottom: '1rem' }}>{majorData.title}</h1>
            <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
              Total Credit Hours: <strong style={{ color: 'var(--foreground)' }}>{calculatedTotalCredits}</strong>
            </p>
          </header>

          {mandatory && (
            <CourseCategory title="Mandatory Courses" credits={mandatory.credit_hours}>
              {plan ? plan.terms.map((term) => (
                <section className="course-group" key={term.title}>
                  <CourseGroupHeading
                    title={term.title}
                    detail={term.earlyMandatoryCredits
                      ? `${term.mandatoryCredits - term.earlyMandatoryCredits} + ${term.earlyMandatoryCredits} credits`
                      : `${term.mandatoryCredits} required credits`}
                  />
                  <CourseList courses={term.mandatory} early={term.earlyMandatory} heading="h4" />
                </section>
              )) : (
                <CourseList courses={mandatory.courses} />
              )}
            </CourseCategory>
          )}
          <CourseCategory title="Elective Courses" credits={requirements.electives.credit_hours}>
            {electiveGroups.map((group) => (
              <section className="course-group" key={group.id}>
                <CourseGroupHeading
                  title={group.title}
                  detail={`${group.courses.length} ${group.courses.length === 1 ? "elective" : "electives"}`}
                />
                <CourseList courses={group.courses} heading="h4" />
              </section>
            ))}
          </CourseCategory>
          <CourseCategory title="Field Training" credits={requirements.field_training.credit_hours}>
            <CourseList courses={requirements.field_training.courses} />
          </CourseCategory>
          <CourseCategory title="Graduation Project" credits={requirements.graduation_project.credit_hours}>
            <CourseList courses={requirements.graduation_project.courses} />
          </CourseCategory>
        </div>
      </CompactCourses>

    </main>
  );
}
