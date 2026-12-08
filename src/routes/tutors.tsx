import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import TutorCard from "../components/common/cards/tutorcard";
import TutorProfile from "../components/tutorprofile";
import CtaBand from "../components/common/ctaband";
import { SearchIcon, XIcon } from "../components/common/icons";
import ScrollRow from "../components/common/scrollrow";
import {
    GRADE_BANDS, SUBJECT_CATEGORIES, tutorCategories, tutorGrades, tutorImage, tutors, type SubjectCategory, type Tutor,
} from "../data/helpers";

export default function Tutors() {
    const [params, setParams] = useSearchParams();
    const subjectParam = params.get("subject") as SubjectCategory | null;
    const subject = subjectParam && SUBJECT_CATEGORIES.includes(subjectParam) ? subjectParam : null;

    const [query, setQuery] = useState("");
    const [band, setBand] = useState(0);
    const [profile, setProfile] = useState<Tutor | null>(null);

    const setSubject = (s: SubjectCategory | null) => {
        const next = new URLSearchParams(params);
        if (s) next.set("subject", s);
        else next.delete("subject");
        setParams(next, { replace: true });
    };

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        const { min, max } = GRADE_BANDS[band];
        return tutors.filter((t) => {
            if (subject && !tutorCategories(t).includes(subject)) return false;
            if (!tutorGrades(t).some((g) => g >= min && g <= max)) return false;
            if (q) {
                const hay = `${t.firstname} ${t.lastname} ${t.subjects.join(" ")}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });
    }, [query, band, subject]);

    const hasFilters = !!(query || band || subject);
    const reset = () => { setQuery(""); setBand(0); setSubject(null); };

    return (
        <main>
            {/* ---------- Header ---------- */}
            <section className="relative overflow-hidden bg-linear-to-b from-primary to-surface">
                <div aria-hidden className="absolute inset-0 dot-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                <div className="container-x relative pt-16 pb-12 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-end">
                    <div className="flex flex-col gap-5 fade-up">
                        <span className="eyebrow-pill bg-white/70 self-start">{tutors.length} expert tutors</span>
                        <h1 className="display text-ink">Meet our wonderful tutoring team</h1>
                        <p className="lead !text-ink/70 max-w-[560px]">
                            Educators, university students, and lifelong learners who make every subject approachable,
                            and fun.
                        </p>
                    </div>
                    <div className="flex -space-x-4 justify-start lg:justify-end fade-up" style={{ animationDelay: "120ms" }}>
                        {tutors.slice(6, 13).map((t, i) => (
                            <img
                                key={t.lastname}
                                src={tutorImage(t)}
                                alt=""
                                className={`size-16 sm:size-20 rounded-full border-4 border-surface object-cover shadow-md ${i >= 5 ? "hidden sm:block" : ""}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Filters ---------- */}
            <section className="sticky top-[72px] z-30 bg-surface/85 backdrop-blur-xl border-b border-black/5">
                <div className="container-x py-4 flex flex-col gap-3">
                    <div className="flex flex-col md:flex-row gap-3">
                        <label className="relative flex-1">
                            <span className="sr-only">Search tutors</span>
                            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                            <input
                                className="field !rounded-full !pl-11"
                                placeholder="Search by name or subject, e.g. “Calculus”"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </label>
                        <ScrollRow label="grade levels" className="md:shrink-0" innerClassName="py-1 -my-1">
                            <div className="segmented" role="group" aria-label="Grade level">
                                {GRADE_BANDS.map((b, i) => (
                                    <button key={b.label} className={`whitespace-nowrap !px-4 ${band === i ? "active" : ""}`} aria-pressed={band === i} onClick={() => setBand(i)}>
                                        {b.label}
                                    </button>
                                ))}
                            </div>
                        </ScrollRow>
                    </div>
                    <ScrollRow label="subjects" innerClassName="flex gap-2">
                        <button className={`toggle-pill whitespace-nowrap ${!subject ? "active" : ""}`} aria-pressed={!subject} onClick={() => setSubject(null)}>
                            All subjects
                        </button>
                        {SUBJECT_CATEGORIES.map((c) => (
                            <button key={c} className={`toggle-pill whitespace-nowrap ${subject === c ? "active" : ""}`} aria-pressed={subject === c} onClick={() => setSubject(c)}>
                                {c}
                            </button>
                        ))}
                    </ScrollRow>
                </div>
            </section>

            {/* ---------- Results ---------- */}
            <section className="container-x py-10 pb-24 flex flex-col gap-6">
                <div className="flex items-center justify-between gap-4">
                    <p className="text-muted" aria-live="polite">
                        Showing <span className="text-ink">{filtered.length}</span> of {tutors.length} tutors
                    </p>
                    {hasFilters && (
                        <button onClick={reset} className="inline-flex items-center gap-1 text-secondary hover:text-secondary-darker">
                            <XIcon size={16} /> Clear filters
                        </button>
                    )}
                </div>

                {filtered.length ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {filtered.map((t, i) => (
                            <div key={`${t.firstname}-${t.lastname}`} className="fade-up h-full" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                                <TutorCard tutor={t} onOpen={() => setProfile(t)} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card p-12 flex flex-col items-center text-center gap-4">
                        <span className="icon-tile !size-14"><SearchIcon size={24} /></span>
                        <h2 className="text-[28px]">No tutors match those filters</h2>
                        <p className="text-muted max-w-[420px]">Try a different subject or grade, or get in touch and we'll find the right tutor for you.</p>
                        <button className="btn btn-outline" onClick={reset}>Clear filters</button>
                    </div>
                )}
            </section>

            <CtaBand title="Not sure who to pick?" text="Tell us about your child and we'll recommend the tutor who's the best fit. It's free." />

            <TutorProfile tutor={profile} onClose={() => setProfile(null)} />
        </main>
    );
}
