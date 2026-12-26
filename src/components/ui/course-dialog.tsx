"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, X } from "@phosphor-icons/react";

export function CourseDialog({ open, onClose, title, label, closeLabel, headerDetails, children }: {
  open: boolean;
  onClose: () => void;
  title: string;
  label: string;
  closeLabel: string;
  headerDetails?: ReactNode;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted || !open) return;
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButton.current?.focus({ preventScroll: true });
  }, [mounted, open]);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" && event.key !== "Tab") return;
      const overlays = document.querySelectorAll("[data-modal-overlay]");
      if (overlays[overlays.length - 1] !== overlay.current) return;
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      const focusable = [...(panel.current?.querySelectorAll<HTMLElement>(
        'a[href], button, input, select, textarea, [tabindex]',
      ) ?? [])].filter((element) => element.tabIndex >= 0 && !element.matches(":disabled") && element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!panel.current?.contains(active) || active === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence onExitComplete={() => trigger.current?.focus({ preventScroll: true })}>
      {open && (
        <div ref={overlay} data-modal-overlay className="course-dialog-overlay">
          <motion.div className="course-dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={label === "Original description" ? `Original description for ${title}` : title}
            className="course-dialog-panel"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.45 }}
          >
            <header className="course-dialog-header">
              <div className="course-dialog-heading">
                <span className="course-dialog-icon"><BookOpen size={22} weight="bold" aria-hidden="true" /></span>
                <div>
                  <div className="course-dialog-label">{label}</div>
                  <h2>{title}</h2>
                </div>
                <button ref={closeButton} type="button" className="course-dialog-close" aria-label={closeLabel} onClick={onClose}>
                  <X size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>
              {headerDetails}
            </header>
            <div className="modal-scroll-content course-dialog-body">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
