"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { CustomDropdown } from "./custom-dropdown";

const majorNames: Record<string, string> = {
  Information_Systems: "Information Systems",
  Artificial_Intelligence: "Artificial Intelligence",
  Computer_Science: "Computer Science",
  Information_Technology: "Information Technology",
  Decision_Support_and_Operations_Research: "Decision Support & Operations Research",
};

export function MajorDropdown({ currentId }: { currentId: string }) {
  const router = useRouter();

  const options = Object.entries(majorNames).map(([id, name]) => ({ id, name }));

  return (
    <CustomDropdown
      value={currentId}
      options={options}
      onChange={(newId) => router.push(`/majors/${newId}`)}
      triggerStyle={{
        background: 'rgba(128,128,128,0.1)',
        border: 'none',
        borderRadius: '9999px',
        padding: '0.5rem 1rem',
        fontWeight: 500,
        width: '100%',
        height: '38px'
      }}
      dropdownStyle={{
        minWidth: '200px',
        right: 0,
        left: 0,
        borderRadius: '1rem'
      }}
    />
  );
}
