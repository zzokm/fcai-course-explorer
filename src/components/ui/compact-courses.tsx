"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const CompactCoursesContext = createContext({ compact: false, revision: 0, toggle: () => {} });

export function useCompactCourses() {
  return useContext(CompactCoursesContext);
}

export function CompactCourses({ children }: { children: ReactNode }) {
  const [view, setView] = useState({ compact: false, revision: 0 });
  return (
    <CompactCoursesContext.Provider value={{ ...view, toggle: () => setView(({ compact, revision }) => ({
      compact: !compact,
      revision: revision + 1,
    })) }}>
      {children}
    </CompactCoursesContext.Provider>
  );
}

export function CompactCoursesButton() {
  const { compact, toggle } = useCompactCourses();
  return <button type="button" className="major-nav-pill" aria-pressed={compact} onClick={toggle}>Compact view</button>;
}
