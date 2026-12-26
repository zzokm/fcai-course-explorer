import { getCoursesData, getPrerequisiteChain, type Course, type MajorId, type PrereqNode } from "./data";
import { getIsStudyPlan } from "./is-study-plan";

const sourceOrder: Record<MajorId, MajorId[]> = {
  Computer_Science: ["Artificial_Intelligence", "Information_Technology", "Information_Systems", "Decision_Support_and_Operations_Research"],
  Information_Technology: ["Computer_Science", "Artificial_Intelligence", "Information_Systems", "Decision_Support_and_Operations_Research"],
  Information_Systems: ["Computer_Science", "Decision_Support_and_Operations_Research", "Information_Technology", "Artificial_Intelligence"],
  Artificial_Intelligence: ["Computer_Science", "Decision_Support_and_Operations_Research", "Information_Technology", "Information_Systems"],
  Decision_Support_and_Operations_Research: ["Information_Systems", "Artificial_Intelligence", "Computer_Science", "Information_Technology"],
};

const sourcePrefixes: Record<MajorId, string> = {
  Computer_Science: "CS",
  Information_Technology: "IT",
  Information_Systems: "IS",
  Artificial_Intelligence: "AI",
  Decision_Support_and_Operations_Research: "DS",
};

function rankByPrerequisites(courses: Course[], passed: Set<string>, sourceCourses: Set<string>) {
  return courses.map((course) => {
    const remaining = new Set<string>();
    let depth = 0;
    let hasOutsidePrerequisite = false;

    function visit(node: PrereqNode, level: number) {
      const creditRequirement = node.code.match(/^Passing (\d+) Credit Hours$/i);
      // The bylaws require 60 passed credit hours to enter Level 3.
      if (passed.has(node.code) || (creditRequirement && Number(creditRequirement[1]) <= 60)) return;

      remaining.add(node.code);
      depth = Math.max(depth, level);
      if (!sourceCourses.has(node.code)) hasOutsidePrerequisite = true;
      node.children.forEach((child) => visit(child, level + 1));
    }

    getPrerequisiteChain(course.code).children.forEach((node) => visit(node, 1));
    return { course, depth, remaining: remaining.size, hasOutsidePrerequisite };
  })
    .sort((a, b) =>
      Number(a.hasOutsidePrerequisite) - Number(b.hasOutsidePrerequisite) ||
      a.depth - b.depth ||
      a.remaining - b.remaining ||
      a.course.name.localeCompare(b.course.name, "en", { ignorePunctuation: true, numeric: true }) ||
      a.course.code.localeCompare(b.course.code),
    )
    .map(({ course }) => course);
}

export function getMajorElectiveGroups(
  majorId: MajorId,
  plan = majorId === "Information_Systems" ? getIsStudyPlan() : undefined,
) {
  const { majors, program_requirements: program } = getCoursesData();
  const passed = new Set([
    ...program.general_requirements.mandatory.courses,
    ...program.general_requirements.elective.courses,
    ...program.university_requirements_no_credit.courses,
    ...program.college_requirements.mathematics_and_basic_sciences.courses,
    ...program.college_requirements.basic_computer_science.courses,
    ...(plan?.terms[0].mandatory ?? []),
  ].map(({ code }) => code));

  const reportedOptions = new Map<string, { source: MajorId; course: Course }>();
  for (const { electives } of plan?.terms ?? []) {
    for (const { id, courses } of electives) {
      for (const course of courses) {
        // When two departments offer the same code, count it with its originating department.
        if (!reportedOptions.has(course.code) || course.code.startsWith(sourcePrefixes[id])) {
          reportedOptions.set(course.code, { source: id, course });
        }
      }
    }
  }

  return [majorId, ...sourceOrder[majorId]].map((id) => {
    const { title, major_requirements: requirements } = majors[id];
    const courses = plan && id !== majorId
      ? [...reportedOptions.values()].filter(({ source }) => source === id).map(({ course }) => course)
      : requirements.electives.courses;
    const sourceCourses = new Set(Object.values(requirements).flatMap((section) =>
      typeof section === "object" ? section.courses.map(({ code }) => code) : [],
    ));

    return { id, title, courses: rankByPrerequisites(courses, passed, sourceCourses) };
  }).filter(({ courses }) => courses.length > 0);
}
