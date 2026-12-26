import assert from "node:assert/strict";
import { test } from "node:test";
import { getAllCourses, getCourseByCode, type Course, type MajorId } from "../src/lib/data";
import { organizeTopics, summarizeCourse } from "../src/lib/course-descriptions";
import { getIsAdvisorContext, getIsStudyPlan } from "../src/lib/is-study-plan";
import { getMajorElectiveGroups } from "../src/lib/major-electives";

const { terms, requirements, otherElectives } = getIsStudyPlan();
const codes = (courses: Course[]) => courses.map(({ code }) => code);

test("course descriptions include an overview and group detailed source topics", () => {
  for (const course of getAllCourses()) {
    const overview = summarizeCourse(course);
    const outline = organizeTopics(course.description, course.code);
    assert.notEqual(overview, course.description, course.code);
    const hasGeneralDescription = /^(This course aims at introducing students to (novel|interesting) topics|Topics which are not included in the curriculum|Particular emphasis is placed on the importance of practical experience)/i.test(course.description.trim());
    assert.equal(outline.length === 0, hasGeneralDescription, course.code);
    assert.ok(outline.length <= 4, course.code);
  }
  assert.ok(organizeTopics(getCourseByCode("IS313")!.description, "IS313").some((topic) => /querying.*MDX/i.test(topic)));
  assert.ok(organizeTopics(getCourseByCode("IS333")!.description, "IS333").includes("Java frameworks: Spring, Hibernate, and JavaServer Faces (JSF)."));
  assert.deepEqual(organizeTopics("One topic. Another topic - A third topic."), ["One topic.", "Another topic.", "A third topic."]);
  assert.deepEqual(organizeTopics("Hadoop ecosystem (Hive - Pig - Spark) - MapReduce"), ["Hadoop ecosystem (Hive, Pig, Spark).", "MapReduce."]);
  const bigDataTopics = organizeTopics(getCourseByCode("IS414")!.description, "IS414");
  assert.equal(bigDataTopics.length, 3);
  assert.ok(bigDataTopics.some((topic) => topic.includes("Hadoop ecosystem (including Hive, Pig, and Spark)")));
});

test("IS terms use the requested mandatory courses in alphabetical order", () => {
  assert.deepEqual(terms.map(({ title }) => title), [
    "Third level - First Term", "Third level - Second Term",
    "Fourth level - First Term", "Fourth level - Second Term",
  ]);
  assert.deepEqual(terms.map(({ mandatory }) => codes(mandatory)), [
    ["CS352", "CS321", "IS332", "IS312", "IS321", "CS341"],
    ["CS361", "IS341", "IS313", "IS322", "IS333", "IS414"],
    ["CS462", "IS434"],
    ["IS422", "IS414"],
  ]);
  assert.deepEqual(terms.map(({ mandatoryCredits }) => mandatoryCredits), [18, 18, 6, 6]);
  assert.deepEqual(terms.map(({ earlyMandatoryCredits }) => earlyMandatoryCredits), [0, 3, 0, 0]);
  assert.deepEqual(terms[1].earlyMandatory, ["IS414"]);
  assert.deepEqual(terms[1].earlyElectives, ["IS424"]);
});

test("elective offerings preserve term and specialization, including shared IT361", () => {
  const groups = terms.map(({ electives }) => Object.fromEntries(
    electives.map(({ id, courses }) => [id, codes(courses)]),
  ));
  assert.deepEqual(groups, [
    {},
    {
      Information_Systems: ["IS424"],
      Computer_Science: ["CS342", "IT361", "CS322", "CS371", "CS453", "CS432"],
      Information_Technology: ["IT361", "IT314", "IT495"],
      Artificial_Intelligence: ["AI496", "AI331"],
    },
    {
      Information_Systems: ["IS442", "IS437", "IS417"],
      Computer_Science: ["CS465"],
      Information_Technology: ["IT432"],
      Decision_Support_and_Operations_Research: ["DS342", "DS456"],
      Artificial_Intelligence: ["AI495"],
    },
    {
      Information_Systems: ["IS448", "IS424", "IS495"],
      Computer_Science: ["CS453", "CS432"],
      Information_Technology: ["IT495"],
      Artificial_Intelligence: ["AI496"],
    },
  ]);
  assert.deepEqual(terms.map(({ electiveOptionCredits }) => electiveOptionCredits), [0, 33, 24, 21]);
  for (const term of terms.filter(({ electives }) => electives.length > 0)) {
    assert.equal(term.electives[0].id, "Information_Systems");
  }
});

test("the term plan and advisor reuse the existing catalog and credit requirements", () => {
  const advisorContext = getIsAdvisorContext();
  for (const term of terms) {
    assert.ok(advisorContext.includes(term.title));
    for (const course of [...term.mandatory, ...term.electives.flatMap((group) => group.courses)]) {
      assert.equal(course, getCourseByCode(course.code));
      assert.ok(advisorContext.includes(`${course.name} (${course.code}), ${course.credit_hours} credits`));
    }
  }
  const scheduledIsCodes = terms.flatMap((term) => term.electives
    .filter(({ id }) => id === "Information_Systems")
    .flatMap(({ courses }) => codes(courses)));
  assert.deepEqual(new Set([...scheduledIsCodes, ...codes(otherElectives)]), new Set(codes(requirements.electives.courses)));
  assert.equal(requirements.electives.credit_hours, 18);
  assert.match(advisorContext, /135 total credits/);
  assert.match(advisorContext, /at least 12 credits/);
  assert.match(advisorContext, /Database Management Systems \(IS312\)/);
  assert.match(advisorContext, /Passing 60 Credit Hours/);
});

test("the IS page groups all 21 IS electives with four sources and lists shared IT361 once", () => {
  const groups = getMajorElectiveGroups("Information_Systems");
  assert.deepEqual(groups.map((group) => [group.id, group.courses.length]), [
    ["Information_Systems", 21],
    ["Computer_Science", 6],
    ["Decision_Support_and_Operations_Research", 2],
    ["Information_Technology", 4],
    ["Artificial_Intelligence", 3],
  ]);
  assert.deepEqual(groups.filter((group) => codes(group.courses).includes("IT361")).map(({ id }) => id), [
    "Information_Technology",
  ]);
  assert.deepEqual(codes(groups[0].courses).slice(-3), ["IS423", "IS446", "IS449"]);
  assert.ok(codes(groups[0].courses).indexOf("IS438") < codes(groups[0].courses).indexOf("IS446"));
  assert.ok(codes(groups[1].courses).includes("CS453"));
  assert.ok(getCourseByCode("CS453")?.prerequisites.includes("CS352"));
});

test("each specialization starts with the courses its students can take with the shared prerequisites", () => {
  const expected: Partial<Record<MajorId, { ready: string[]; advanced: string; sources: MajorId[] }>> = {
    Computer_Science: {
      ready: ["CS434", "CS435", "CS436", "CS465"],
      advanced: "CS473",
      sources: ["Artificial_Intelligence", "Information_Technology", "Information_Systems", "Decision_Support_and_Operations_Research"],
    },
    Information_Technology: {
      ready: ["IT495", "IT496"],
      advanced: "IT428",
      sources: ["Computer_Science", "Artificial_Intelligence", "Information_Systems", "Decision_Support_and_Operations_Research"],
    },
    Artificial_Intelligence: {
      ready: ["AI495", "AI496"],
      advanced: "AI433",
      sources: ["Computer_Science", "Decision_Support_and_Operations_Research", "Information_Technology", "Information_Systems"],
    },
    Decision_Support_and_Operations_Research: {
      ready: ["DS342", "DS343", "DS456", "DS495", "DS496"],
      advanced: "DS432",
      sources: ["Information_Systems", "Artificial_Intelligence", "Computer_Science", "Information_Technology"],
    },
  };
  for (const [major, { ready, advanced, sources }] of Object.entries(expected)) {
    const groups = getMajorElectiveGroups(major as MajorId);
    assert.deepEqual(groups.map(({ id }) => id), [major, ...sources]);
    assert.deepEqual(codes(groups[0].courses).slice(0, ready.length), ready);
    assert.equal(groups[0].courses.at(-1)?.code, advanced);
    const allCourses = groups.flatMap(({ courses }) => codes(courses));
    assert.equal(new Set(allCourses).size, allCourses.length);
  }
});
