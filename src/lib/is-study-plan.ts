import { getCourseByCode, getCoursesData, type Course, type MajorId } from "./data";

const informationSystems = "Information_Systems";

interface TermSchedule {
  level: 3 | 4;
  term: 1 | 2;
  mandatory: string[];
  earlyMandatory?: string[];
  earlyElectives?: string[];
  electives?: Partial<Record<MajorId, string[]>>;
  unavailableElectives?: MajorId[];
}

const schedules: TermSchedule[] = [
  {
    level: 3,
    term: 1,
    mandatory: ["CS341", "CS321", "IS312", "IS332", "CS352", "IS321"],
  },
  {
    level: 3,
    term: 2,
    mandatory: ["IS341", "IS333", "IS313", "IS322", "CS361", "IS414"],
    earlyMandatory: ["IS414"],
    earlyElectives: ["IS424"],
    unavailableElectives: ["Decision_Support_and_Operations_Research"],
    electives: {
      Information_Systems: ["IS424"],
      Computer_Science: ["CS371", "IT361", "CS342", "CS322", "CS432", "CS453"],
      Information_Technology: ["IT361", "IT314", "IT495"],
      Artificial_Intelligence: ["AI331", "AI496"],
    },
  },
  {
    level: 4,
    term: 1,
    mandatory: ["IS434", "CS462"],
    electives: {
      Information_Systems: ["IS437", "IS442", "IS417"],
      Computer_Science: ["CS465"],
      Information_Technology: ["IT432"],
      Decision_Support_and_Operations_Research: ["DS342", "DS456"],
      Artificial_Intelligence: ["AI495"],
    },
  },
  {
    level: 4,
    term: 2,
    mandatory: ["IS422", "IS414"],
    unavailableElectives: ["Decision_Support_and_Operations_Research"],
    electives: {
      Information_Systems: ["IS448", "IS495", "IS424"],
      Computer_Science: ["CS453", "CS432"],
      Information_Technology: ["IT495"],
      Artificial_Intelligence: ["AI496"],
    },
  },
];

export function sortCourses(courses: readonly Course[]) {
  return [...courses].sort((a, b) => a.name.localeCompare(b.name, "en") || a.code.localeCompare(b.code));
}

function resolveCourses(codes: string[]) {
  return sortCourses(codes.map((code) => {
    const course = getCourseByCode(code);
    if (!course) throw new Error(`Missing IS study plan course: ${code}`);
    return course;
  }));
}

export function getIsStudyPlan() {
  const majors = getCoursesData().majors;
  const requirements = majors[informationSystems].major_requirements;
  const terms = schedules.map((schedule) => {
    const mandatoryCourses = resolveCourses(schedule.mandatory);
    const earlyMandatory = mandatoryCourses.filter(({ code }) => schedule.earlyMandatory?.includes(code));
    const mandatory = [
      ...mandatoryCourses.filter(({ code }) => !schedule.earlyMandatory?.includes(code)),
      ...earlyMandatory,
    ];
    const electives = (Object.keys(schedule.electives ?? {}) as MajorId[]).map((id) => ({
      id,
      title: majors[id].title,
      courses: resolveCourses(schedule.electives?.[id] ?? []),
    }));
    const uniqueElectives = new Map(electives.flatMap(({ courses }) =>
      courses.map((course) => [course.code, course.credit_hours] as const),
    ));

    return {
      level: schedule.level,
      term: schedule.term,
      title: `${schedule.level === 3 ? "Third" : "Fourth"} level - ${schedule.term === 1 ? "First" : "Second"} Term`,
      mandatory,
      mandatoryCredits: mandatory.reduce((total, course) => total + course.credit_hours, 0),
      earlyMandatoryCredits: earlyMandatory.reduce((total, course) => total + course.credit_hours, 0),
      earlyMandatory: schedule.earlyMandatory,
      electives,
      electiveOptionCredits: [...uniqueElectives.values()].reduce((total, credits) => total + credits, 0),
      earlyElectives: schedule.earlyElectives,
      unavailableElectives: (schedule.unavailableElectives ?? []).map((id) => majors[id].title),
    };
  });
  const scheduledElectives = new Set(terms.flatMap((term) =>
    term.electives.find((group) => group.id === informationSystems)?.courses.map((course) => course.code) ?? [],
  ));

  return {
    terms,
    requirements,
    otherElectives: sortCourses(requirements.electives.courses.filter((course) => !scheduledElectives.has(course.code))),
  };
}

function describeCourse(course: Course) {
  const prerequisites = course.prerequisites.map((code) => {
    const prerequisite = getCourseByCode(code);
    return prerequisite ? `${prerequisite.name} (${code})` : code;
  });
  return `- ${course.name} (${course.code}), ${course.credit_hours} credits. Prerequisites: ${prerequisites.join(", ") || "none"}.`;
}

export function getIsAdvisorContext() {
  const { terms, requirements, otherElectives } = getIsStudyPlan();
  const electiveHours = requirements.electives.credit_hours;
  const project = requirements.graduation_project;
  const training = requirements.field_training;

  return [
    "Information Systems (IS) registration plan supplied by a student. Treat the term offerings as cohort guidance and refer students to the faculty registration system to confirm availability.",
    `The 2024 bylaw requires 135 total credits. Of the ${electiveHours} major elective credits (six 3-credit courses), at least 12 credits (four courses) must come from IS departmental electives. The remaining 6 credits (two courses) may come from IS or from another department, subject to prerequisites. Graduation includes ${project.credit_hours} project credits and ${training.credit_hours} field training credits. The study plan places field training between Levels 3 and 4.`,
    "The regular-term limit is 18 credits at a starting-semester GPA of at least 2.0. Article 4 allows up to 21 credits for a starting-semester GPA of at least 3.0, for fourth-level students with at least 2.0, or for students registering a previously incomplete course with at least 2.0. Below 2.0 the regular limits are 15 credits for a GPA above 1.0 and 12 credits for a GPA of 1.0 or below.",
    "A course listed in multiple terms or departments is one course and may only count once. The term-plan category determines how the course fits into the IS plan even when the catalog classifies it differently within its home department.",
    ...terms.map((term) => [
      `### ${term.title}`,
      term.earlyMandatoryCredits > 0
        ? `Mandatory courses (${term.mandatoryCredits - term.earlyMandatoryCredits} credits plus ${term.earlyMandatoryCredits} if early enrollment is available)`
        : `Mandatory courses (${term.mandatoryCredits} credits)`,
      ...term.mandatory.map((course) => describeCourse(course) + (term.earlyMandatory?.includes(course.code) ? " May be available early from Level 4." : "")),
      ...term.electives.flatMap((group) => [
        `Elective options from ${group.title}`,
        ...group.courses.map((course) => describeCourse(course) + (term.earlyElectives?.includes(course.code) ? " Available early from Level 4." : "")),
      ]),
      ...(term.electives.length > 0
        ? [`The elective options total ${term.electiveOptionCredits} available credits across distinct courses. This is an options pool, not a registration requirement.`]
        : ["No elective offerings were listed for this term."]),
      ...term.unavailableElectives.map((title) => `No ${title} electives are listed for this term.`),
    ].join("\n")),
    "Additional IS catalog electives without term assignments in the supplied plan",
    ...otherElectives.map(describeCourse),
    project.title,
    ...project.courses.map(describeCourse),
    training.title,
    ...training.courses.map(describeCourse),
  ].join("\n");
}
