import plansData from "./plans.json" with { type: "json" };
import tutorsData from "./tutors.json" with { type: "json" };

export type Plan = {
    plan_title: string;
    plan_desc: string;
    in_person_price: string;
    virtual_price: string;
    save_per_hour_amt?: number;
    plan_value: string;
};

export type Tutor = {
    firstname: string;
    lastname: string;
    subjects: string[];
    blurb: string;
};

export type Modality = "in-person" | "virtual";

export const plans = plansData as Plan[];
export const tutors = tutorsData as Tutor[];

export const POPULAR_PLAN = "20-hour";
export const BASE_RATE: Record<Modality, number> = { "in-person": 60, virtual: 50 };

/** "550$" -> 550, "60$/hour" -> 60 */
export const parsePrice = (s: string) => Number(s.replace(/[^0-9.]/g, ""));

/** "10-hour" -> 10, "pay-as-you-go" -> null */
export const planHours = (value: string) => {
    const m = value.match(/^(\d+)-hour$/);
    return m ? Number(m[1]) : null;
};

export const findPlan = (value?: string) => plans.find((p) => p.plan_value === value);

export const planPrice = (plan: Plan, modality: Modality) =>
    parsePrice(modality === "in-person" ? plan.in_person_price : plan.virtual_price);

export const perHour = (plan: Plan, modality: Modality) => {
    const hours = planHours(plan.plan_value);
    const price = planPrice(plan, modality);
    return hours ? Math.round((price / hours) * 100) / 100 : price;
};

export const money = (n: number) => `$${n.toLocaleString("en-CA")}`;

export const tutorImage = (t: Tutor) =>
    `/tutors/${t.firstname.toLowerCase()}-${t.lastname.toLowerCase()}.jpg`;

/* ---------- Subjects ---------- */

export const SUBJECT_CATEGORIES = [
    "Math",
    "Science",
    "English",
    "Social Studies",
    "Computer Science",
    "Business",
] as const;

export type SubjectCategory = (typeof SUBJECT_CATEGORIES)[number];

const CATEGORY_MATCHERS: [SubjectCategory, RegExp][] = [
    ["Computer Science", /computer science|coding/i],
    ["Business", /economics|business|accounting/i],
    ["Math", /math|functions|calculus/i],
    ["Science", /science|physics|chemistry|biology/i],
    ["English", /english|reading|writer/i],
    ["Social Studies", /history|geography|civics|social studies/i],
];

export const categorize = (subject: string): SubjectCategory | null =>
    CATEGORY_MATCHERS.find(([, re]) => re.test(subject))?.[0] ?? null;

export const tutorCategories = (t: Tutor) =>
    [...new Set(t.subjects.map(categorize).filter(Boolean))] as SubjectCategory[];

export const tutorGrades = (t: Tutor) =>
    t.subjects.map((s) => Number(s.match(/Grade (\d+)/)?.[1])).filter((n) => !Number.isNaN(n));

export const tutorGradeRange = (t: Tutor) => {
    const g = tutorGrades(t);
    const lo = Math.min(...g);
    const hi = Math.max(...g);
    return lo === hi ? `Grade ${lo}` : `Grades ${lo}–${hi}`;
};

export const GRADE_BANDS = [
    { label: "All grades", min: 1, max: 12 },
    { label: "Elementary (1–5)", min: 1, max: 5 },
    { label: "Middle (6–8)", min: 6, max: 8 },
    { label: "High school (9–12)", min: 9, max: 12 },
];

export const categoryCounts = () => {
    const counts = Object.fromEntries(SUBJECT_CATEGORIES.map((c) => [c, 0])) as Record<SubjectCategory, number>;
    tutors.forEach((t) => tutorCategories(t).forEach((c) => counts[c]++));
    return counts;
};

/** The blurbs open with a greeting ("Hi!"), so the intro is the sentence after it. */
export const tutorIntro = (t: Tutor) => t.blurb.split(/(?<=[.!?])\s/)[1] ?? t.blurb;
