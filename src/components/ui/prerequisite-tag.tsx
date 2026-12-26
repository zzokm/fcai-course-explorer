"use client";

import { useState } from "react";
import { CourseDialog } from "./course-dialog";
import { CourseDescription } from "./course-description";
import { summarizeCourse } from "@/lib/course-descriptions";
import { PrereqNode } from "@/lib/data";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Tag, TreeStructure, BookOpen, ArrowRight } from "@phosphor-icons/react";
import { ExternalLinkIcon } from "./external-link-icon";

// Recursive prerequisite tree node
function PrereqTreeNode({ node, depth = 0 }: { node: PrereqNode; depth?: number }) {
  const [expanded, setExpanded] = useState(depth === 0);
  const hasChildren = node.children.length > 0;
  const isTextOnly = !node.course;

  return (
    <div style={{ marginLeft: depth > 0 ? '1.5rem' : 0 }}>
      <div
        onClick={() => hasChildren && setExpanded(e => !e)}
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem',
          padding: '0.75rem 1rem',
          borderRadius: '0.75rem',
          background: depth === 0 ? 'var(--card-bg-outer)' : 'transparent',
          border: depth === 0 ? '1px solid var(--card-border-outer)' : 'none',
          cursor: hasChildren ? 'pointer' : 'default',
          transition: 'background 0.15s',
          marginBottom: '0.5rem',
          position: 'relative',
        }}
      >
        {/* Connector line for nested items */}
        {depth > 0 && (
          <div style={{
            position: 'absolute',
            left: '-1rem',
            top: '50%',
            width: '1rem',
            height: '1px',
            background: 'var(--card-border-outer)',
          }} />
        )}

        <div style={{
          flexShrink: 0,
          width: '2rem',
          height: '2rem',
          borderRadius: '0.5rem',
          background: isTextOnly ? 'rgba(128,128,128,0.15)' : 'var(--foreground)',
          color: isTextOnly ? 'var(--foreground)' : 'var(--background)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.65rem',
          fontWeight: 700,
          letterSpacing: '0.02em',
        }}>
          {isTextOnly ? '!' : node.code.replace(/[^A-Z]/gi, '').slice(0, 2).toUpperCase()}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
              {node.course ? node.course.name : node.code}
            </span>
            {node.course && (
              <span style={{ fontSize: '0.7rem', opacity: 0.5, fontWeight: 500 }}>{node.code}</span>
            )}
          </div>
          {node.course && (
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.3rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.7rem', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                <Clock size={11} /> {node.course.credit_hours} Credits
              </span>
              {node.course.type && (
                <span style={{ fontSize: '0.7rem', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Tag size={11} /> {node.course.type}
                </span>
              )}
            </div>
          )}
          {node.course?.description && (
            <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', opacity: 0.65, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {summarizeCourse(node.course)}
            </p>
          )}
          {isTextOnly && (
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', opacity: 0.6 }}>
              Non-course requirement
            </p>
          )}
        </div>

        {hasChildren && (
          <motion.div
            animate={{ rotate: expanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            style={{ flexShrink: 0, opacity: 0.5 }}
          >
            <ArrowRight size={14} />
          </motion.div>
        )}
      </div>

      <AnimatePresence initial={false}>
        {expanded && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: 'hidden', borderLeft: '1px solid var(--card-border-outer)', marginLeft: '1.5rem', paddingLeft: '0.5rem', marginBottom: '0.5rem' }}
          >
            {node.children.map(child => (
              <PrereqTreeNode key={child.code} node={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PrerequisiteTag({ code, chain, variant = "pill", displayName }: { code: string; chain: PrereqNode; variant?: "pill" | "markdown"; displayName?: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const course = chain.course;
  if (!course) {
    return variant === "pill" ? <span className="prerequisite-tag">{code}</span> : <>{displayName || code}</>;
  }

  return (
    <>
      {variant === "pill" ? (
        <button
          type="button"
          className="prerequisite-tag"
          aria-haspopup="dialog"
          onClick={() => setIsOpen(true)}
        >
          <ExternalLinkIcon />
          {course.name}
        </button>
      ) : (
        <span
          onClick={() => setIsOpen(true)}
          style={{
            background: 'var(--card-bg-outer)',
            border: '1px solid var(--card-border-outer)',
            borderBottom: '1px dotted currentColor',
            padding: '0.1rem 0.45rem',
            borderRadius: '0.4rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85em',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: 'inherit',
            fontWeight: 600,
            margin: '0 0.2rem',
            verticalAlign: 'text-bottom',
          }}
        >
          <BookOpen size={14} weight="bold" />
          {displayName || code}
        </span>
      )}

      <CourseDialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={course?.name ?? code}
        label={variant === "markdown" ? "Course Details" : "Prerequisite"}
        closeLabel="Close prerequisite details"
        headerDetails={course && (
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', fontWeight: 500, background: 'var(--card-bg-outer)', border: '1px solid var(--card-border-outer)', padding: '0.3rem 0.75rem', borderRadius: '9999px' }}>
                <Clock size={14} /> {course.credit_hours} Credits
              </span>
              {course.type && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', fontWeight: 500, background: 'var(--card-bg-outer)', border: '1px solid var(--card-border-outer)', padding: '0.3rem 0.75rem', borderRadius: '9999px' }}>
                  <Tag size={14} /> {course.type}
                </span>
              )}
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', fontWeight: 500, background: 'var(--card-bg-outer)', border: '1px solid var(--card-border-outer)', padding: '0.3rem 0.75rem', borderRadius: '9999px' }}>
                {code}
              </span>
            </div>
        )}
      >
        {/* Description */}
        {course?.description && (
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ margin: '0 0 0.6rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.5 }}>Description</h3>
            <CourseDescription course={course} />
          </div>
        )}

        {/* Prerequisite chain */}
        {chain.children.length > 0 && (
          <div>
            <h3 style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.5, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <TreeStructure size={14} /> Prerequisite Chain
            </h3>
            {chain.children.map(child => (
              <PrereqTreeNode key={child.code} node={child} depth={0} />
            ))}
          </div>
        )}

        {chain.children.length === 0 && (
          <p style={{ margin: 0, fontSize: '0.875rem', opacity: 0.5, fontStyle: 'italic', textAlign: 'center', paddingTop: '0.5rem' }}>
            No further prerequisites.
          </p>
        )}
      </CourseDialog>
    </>
  );
}
