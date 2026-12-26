"use client";

import { useId, useState, type ReactNode } from "react";
import { CaretDown, Eye } from "@phosphor-icons/react";
import { type Course } from "@/lib/data";
import { CourseDialog } from "./course-dialog";
import { useCompactCourses } from "./compact-courses";
import { organizeTopics, summarizeCourse } from "@/lib/course-descriptions";

export function CourseDescription({ course, children, collapsible = false }: { course: Course; children?: ReactNode; collapsible?: boolean }) {
  const [showOriginal, setShowOriginal] = useState(false);
  const [expandedAt, setExpandedAt] = useState(-1);
  const { compact, revision } = useCompactCourses();
  const descriptionId = useId();
  const compactMode = compact && collapsible;
  const expanded = !compactMode || expandedAt === revision;
  const original = course.description;
  const topics = organizeTopics(original ?? "", course.code);

  return (
    <>
      {compactMode && (
        <button type="button" className="course-description-toggle" aria-expanded={expanded} aria-controls={descriptionId}
          onClick={() => setExpandedAt(expanded ? -1 : revision)}>
          <CaretDown size={12} aria-hidden="true" />
          {expanded ? "Hide description" : "Show description"}
        </button>
      )}
      <div className="course-description" id={descriptionId} hidden={!expanded}>
        <p>{summarizeCourse(course)}</p>
        {topics.length > 0 && (
          <>
            <p className="course-topics-label">Course topics</p>
            <ul>{topics.map((topic, index) => <li key={index}>{topic}</li>)}</ul>
          </>
        )}
        {original?.trim() && (
          <>
            <button
              type="button"
              className="course-description-eye"
              aria-label={`View original description for ${course.name}`}
              title="View original description"
              aria-haspopup="dialog"
              onClick={() => setShowOriginal(true)}
            >
              <Eye size={13} aria-hidden="true" />
            </button>
            <CourseDialog open={showOriginal} title={course.name} label="Original description" closeLabel="Close original description" onClose={() => setShowOriginal(false)}>
              <p className="course-dialog-original">{original}</p>
            </CourseDialog>
          </>
        )}
      </div>
      {children}
    </>
  );
}
