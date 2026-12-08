import { useNavigate, Link } from "react-router";
import { useState } from "react";
import Reveal from "../components/common/reveal";
import SectionHeader from "../components/common/sectionheader";
import Faq from "../components/common/faq";
import CtaBand from "../components/common/ctaband";
import TutorCard from "../components/common/cards/tutorcard";
import TutorProfile from "../components/tutorprofile";
import { useContact } from "../contact";
import {
    ArrowRightIcon, BookOpenIcon, BriefcaseIcon, CalculatorIcon, CalendarIcon, CodeIcon, FlaskIcon, GlobeIcon,
    HeartIcon, LaptopIcon, MessageIcon, ShieldCheckIcon, StarIcon, TargetIcon, TrendingUpIcon, UsersIcon, CheckIcon,
} from "../components/common/icons";
import { categoryCounts, tutorImage, tutors, type SubjectCategory, type Tutor } from "../data/helpers";
import { FAQS, TESTIMONIALS } from "../data/content";

const SUBJECT_META: Record<SubjectCategory, { icon: typeof BookOpenIcon; desc: string }> = {
    "Math": { icon: CalculatorIcon, desc: "From counting to calculus" },
    "Science": { icon: FlaskIcon, desc: "Biology, chemistry & physics" },
    "English": { icon: BookOpenIcon, desc: "Reading, writing & literature" },
    "Social Studies": { icon: GlobeIcon, desc: "History, geography & civics" },
    "Computer Science": { icon: CodeIcon, desc: "Coding fundamentals to Gr. 12 CS" },
    "Business": { icon: BriefcaseIcon, desc: "Economics, accounting & leadership" },
};

const STEPS = [
    { icon: MessageIcon, title: "Free consultation", text: "Tell us about your child, their goals, and where they're getting stuck." },
    { icon: UsersIcon, title: "Get matched", text: "We pair them with a tutor whose expertise and style fit how they learn." },
    { icon: CalendarIcon, title: "Learn on your schedule", text: "Weekday evenings or weekends, in-person or virtually — your call." },
    { icon: TrendingUpIcon, title: "Watch them grow", text: "Regular check-ins keep you in the loop on progress and next steps." },
];

const FEATURED = ["Sarah Patel", "David Kim", "Emily Rodriguez", "Daniel Singh"]
    .map((n) => tutors.find((t) => `${t.firstname} ${t.lastname}` === n)!)
    .filter(Boolean);

export default function HomePage() {
    const navigate = useNavigate();
    const openContact = useContact();
    const counts = categoryCounts();
    const [profile, setProfile] = useState<Tutor | null>(null);

    return (
        <main>
            {/* ---------- Hero ---------- */}
            <section className="relative overflow-hidden bg-linear-to-b from-primary to-surface">
                <div aria-hidden className="absolute inset-0 dot-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                <div className="container-x relative grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center pt-12 pb-20 lg:pt-20 lg:pb-28">
                    <div className="flex flex-col gap-7 items-start fade-up">
                        <span className="eyebrow-pill bg-white/70">
                            <span className="size-2 rounded-full bg-secondary animate-pulse" /> Now enrolling · Grades 1–12
                        </span>
                        <h1 className="display text-ink">
                            Find the right tutor for <span className="text-secondary italic">your child.</span>
                        </h1>
                        <p className="lead max-w-[540px] !text-ink/70">
                            At FunLearn, we believe learning should be personalized and enjoyable. Our expert tutors
                            help students build skills, confidence, and a genuine love of learning — in-person or online.
                        </p>
                        <div className="flex flex-col xs:flex-row gap-3 w-full xs:w-auto">
                            <button className="btn btn-primary btn-lg" onClick={() => navigate("/plans")}>
                                View plans <ArrowRightIcon size={18} />
                            </button>
                            <button
                                className="btn btn-outline btn-lg"
                                onClick={() => navigate("/plans", { state: { scrollToServices: true } })}
                            >
                                Our services
                            </button>
                        </div>
                        <div className="flex items-center gap-4 pt-2">
                            <div className="flex -space-x-3 shrink-0">
                                {tutors.slice(0, 5).map((t, i) => (
                                    <img key={t.lastname} src={tutorImage(t)} alt="" className={`size-11 rounded-full border-[3px] border-white object-cover ${i === 4 ? "hidden xs:block" : ""}`} />
                                ))}
                            </div>
                            <div className="flex flex-col">
                                <span className="flex text-amber-400 gap-0.5">
                                    {[...Array(5)].map((_, i) => <StarIcon key={i} size={16} />)}
                                </span>
                                <span className="text-[15px] text-ink/70">Trusted by <span className="text-ink">2,000+ students</span></span>
                            </div>
                        </div>
                    </div>

                    <div className="relative fade-up" style={{ animationDelay: "120ms" }}>
                        <div className="relative rounded-[36px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(20,22,28,0.45)] aspect-[4/3.4]">
                            <img src="/homepage-image.jpg" alt="A FunLearn tutor reading with two young students" className="size-full object-cover" />
                        </div>
                        <div className="glass float absolute -left-4 sm:-left-10 top-8 rounded-2xl p-4 shadow-xl flex items-center gap-3">
                            <span className="icon-tile !size-11"><TrendingUpIcon /></span>
                            <div className="flex flex-col">
                                <span className="font-serif text-[22px] leading-none">94%</span>
                                <span className="text-sm text-muted">of parents see progress</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------- Stats ---------- */}
            <section className="container-x -mt-10 relative z-10">
                <Reveal className="card overflow-hidden grid grid-cols-2 lg:grid-cols-4 gap-px bg-black/5">
                    {[
                        { n: "2,000+", l: "Students tutored" },
                        { n: `${tutors.length}`, l: "Expert tutors" },
                        { n: "1–12", l: "Grades covered" },
                        { n: "24h", l: "Response time" },
                    ].map((s) => (
                        <div key={s.l} className="bg-white p-7 flex flex-col gap-1 items-center text-center">
                            <span className="font-serif text-[40px] leading-none text-secondary">{s.n}</span>
                            <span className="text-muted">{s.l}</span>
                        </div>
                    ))}
                </Reveal>
            </section>

            {/* ---------- Subjects ---------- */}
            <section className="section">
                <div className="container-x flex flex-col gap-12">
                    <SectionHeader eyebrow="What we teach" title="Every core subject, every grade">
                        Whether your child needs to catch up, keep up, or get ahead, we have a tutor for it.
                    </SectionHeader>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {(Object.keys(SUBJECT_META) as SubjectCategory[]).map((c, i) => {
                            const { icon: Icon, desc } = SUBJECT_META[c];
                            return (
                                <Reveal key={c} delay={i * 60}>
                                    <Link
                                        to={`/tutors?subject=${encodeURIComponent(c)}`}
                                        className="card card-hover group p-6 flex items-center gap-5 h-full"
                                    >
                                        <span className={`icon-tile shrink-0 !size-14 ${i % 2 ? "icon-tile-blue" : ""}`}><Icon size={24} /></span>
                                        <div className="flex flex-col gap-0.5 flex-1">
                                            <h3 className="text-[22px] text-ink">{c}</h3>
                                            <p className="text-muted text-[15px]">{desc}</p>
                                        </div>
                                        <span className="text-sm text-muted whitespace-nowrap flex items-center gap-1 group-hover:text-secondary transition-colors">
                                            {counts[c]} {counts[c] === 1 ? "tutor" : "tutors"} <ArrowRightIcon size={14} />
                                        </span>
                                    </Link>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ---------- How it works ---------- */}
            <section className="section bg-white">
                <div className="container-x flex flex-col gap-14">
                    <SectionHeader eyebrow="How it works" title="Getting started is easy">
                        From first call to first breakthrough, we make the process simple for families.
                    </SectionHeader>
                    <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                        <div aria-hidden className="hidden lg:block absolute top-8 left-[12%] right-[12%] border-t-2 border-dashed border-primary" />
                        {STEPS.map((s, i) => (
                            <Reveal as="li" key={s.title} delay={i * 100} className="relative flex flex-col items-center text-center gap-4 px-2">
                                <span className="relative size-16 rounded-2xl bg-secondary text-white flex items-center justify-center shadow-lg shadow-secondary/30">
                                    <s.icon size={26} />
                                    <span className="absolute -top-2 -right-2 size-7 rounded-full bg-primary-darker text-white text-sm flex items-center justify-center border-2 border-white">
                                        {i + 1}
                                    </span>
                                </span>
                                <h3 className="text-[22px] text-ink">{s.title}</h3>
                                <p className="text-muted leading-relaxed">{s.text}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ---------- Why FunLearn ---------- */}
            <section className="section">
                <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
                    <Reveal className="relative order-2 lg:order-1">
                        <div className="grid grid-cols-2 gap-4">
                            <img src="/plans/20-hour.jpg" alt="" className="rounded-3xl aspect-square object-cover shadow-lg" />
                            <img src="/plans/30-hour.jpg" alt="" className="rounded-3xl aspect-square object-cover shadow-lg mt-10" />
                            <img src="/plans/10-hour.jpg" alt="" className="rounded-3xl aspect-square object-cover shadow-lg -mt-10" />
                            <div className="rounded-3xl aspect-square bg-secondary text-white p-6 flex flex-col justify-end gap-1">
                                <span className="font-serif text-[48px] leading-none">1-on-1</span>
                                <span className="text-white/80">Every session is personal</span>
                            </div>
                        </div>
                    </Reveal>
                    <div className="flex flex-col gap-8 order-1 lg:order-2">
                        <SectionHeader align="left" eyebrow="Why FunLearn" title="Tutoring that fits your family">
                            We go beyond better grades — we help students develop strong study habits, critical thinking,
                            and confidence that lasts.
                        </SectionHeader>
                        <div className="flex flex-col gap-5">
                            {[
                                { icon: LaptopIcon, t: "Flexibility", d: "In-person or virtual sessions that work around your family's busy schedule." },
                                { icon: ShieldCheckIcon, t: "Expertise", d: "Every tutor is an expert in their subject with real tutoring experience." },
                                { icon: HeartIcon, t: "Special needs support", d: "Tutors trained to adapt their teaching so lessons just click." },
                                { icon: TargetIcon, t: "Goal-focused", d: "Clear goals and regular check-ins so you always know how things are going." },
                            ].map((f, i) => (
                                <Reveal key={f.t} delay={i * 80} className="flex gap-4">
                                    <span className="icon-tile shrink-0"><f.icon size={22} /></span>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-[21px] text-ink">{f.t}</h3>
                                        <p className="text-muted leading-relaxed">{f.d}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------- Featured tutors ---------- */}
            <section className="section bg-primary/40">
                <div className="container-x flex flex-col gap-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <SectionHeader align="left" eyebrow="Meet the team" title="Tutors your kids will love">
                            Friendly, experienced educators across every subject and grade.
                        </SectionHeader>
                        <Link to="/tutors" className="btn btn-outline shrink-0 self-start md:self-auto">
                            Meet all {tutors.length} tutors <ArrowRightIcon size={18} />
                        </Link>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {FEATURED.map((t, i) => (
                            <Reveal key={t.lastname} delay={i * 80} className="h-full">
                                <TutorCard tutor={t} onOpen={() => setProfile(t)} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Testimonials ---------- */}
            <section className="section">
                <div className="container-x flex flex-col gap-12">
                    <SectionHeader eyebrow="Testimonials" title="Families love learning with us" />
                    <div className="grid md:grid-cols-3 gap-5">
                        {TESTIMONIALS.map((t, i) => (
                            <Reveal key={t.name} delay={i * 100} className={`card p-7 flex flex-col gap-5 ${i === 1 ? "md:-translate-y-4 bg-secondary! text-white" : ""}`}>
                                <span className={`flex gap-0.5 ${i === 1 ? "text-white" : "text-amber-400"}`}>
                                    {[...Array(5)].map((_, k) => <StarIcon key={k} size={18} />)}
                                </span>
                                <p className={`font-serif text-[19px] leading-relaxed ${i === 1 ? "text-white" : "text-ink"}`}>“{t.quote}”</p>
                                <div className="mt-auto flex items-center gap-3">
                                    <span className={`size-11 rounded-full flex items-center justify-center text-lg ${i === 1 ? "bg-white/20" : "bg-primary-light text-primary-darker"}`}>
                                        {t.name[0]}
                                    </span>
                                    <div className="flex flex-col">
                                        <span>{t.name}</span>
                                        <span className={`text-sm ${i === 1 ? "text-white/75" : "text-muted"}`}>{t.detail}</span>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- FAQ ---------- */}
            <section className="section !pt-0">
                <div className="container-x grid lg:grid-cols-[1fr_1.4fr] gap-12">
                    <div className="flex flex-col gap-6">
                        <SectionHeader align="left" eyebrow="FAQ" title="Questions? We've got answers.">
                            Can't find what you're looking for? Our team is happy to help.
                        </SectionHeader>
                        <ul className="flex flex-col gap-2 text-muted">
                            {["Free first consultation", "No long-term contracts", "Switch tutors anytime"].map((x) => (
                                <li key={x} className="flex items-center gap-2"><CheckIcon size={18} className="text-secondary" /> {x}</li>
                            ))}
                        </ul>
                        <button className="btn btn-primary self-start" onClick={openContact}>Ask us anything</button>
                    </div>
                    <Faq items={FAQS} />
                </div>
            </section>

            <CtaBand />

            <TutorProfile tutor={profile} onClose={() => setProfile(null)} />
        </main>
    );
}
