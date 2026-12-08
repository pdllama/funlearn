import { Link } from "react-router";
import Reveal from "../components/common/reveal";
import SectionHeader from "../components/common/sectionheader";
import CtaBand from "../components/common/ctaband";
import {
    ArrowRightIcon, HeartIcon, LaptopIcon, SparklesIcon, TargetIcon, TrendingUpIcon, UsersIcon, BookOpenIcon, GraduationCapIcon,
} from "../components/common/icons";
import { tutorImage, tutors } from "../data/helpers";

const VALUES = [
    { icon: TargetIcon, title: "Personalized", text: "Every student learns differently. We match learners with tutors who adapt to their needs, goals, and learning preferences." },
    { icon: TrendingUpIcon, title: "Confidence first", text: "Better grades matter, but so do strong study habits, critical thinking, and believing you can do it." },
    { icon: SparklesIcon, title: "Curiosity", text: "We aim to spark a genuine love of learning that serves students throughout their educational journey." },
    { icon: HeartIcon, title: "Supportive", text: "An encouraging environment where every learner, whatever their starting point, can thrive." },
];

const JOURNEY = [
    { icon: UsersIcon, title: "A small local effort", text: "Educators, university students, and lifelong learners came together to help local students overcome academic challenges." },
    { icon: BookOpenIcon, title: "Growing our subjects", text: "Word spread, and we expanded to support learners from Grade 1 through Grade 12 across a wide range of subjects." },
    { icon: LaptopIcon, title: "Learning from anywhere", text: "We added virtual tutoring so families could learn in whatever way fits their schedule." },
    { icon: GraduationCapIcon, title: "Today", text: `More than 2,000 students supported by a diverse team of ${tutors.length} expert tutors, and counting.` },
];

export default function AboutUs() {
    return (
        <main>
            {/* ---------- Hero ---------- */}
            <section className="relative overflow-hidden bg-linear-to-b from-primary to-surface">
                <div aria-hidden className="absolute inset-0 dot-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                <div className="container-x relative grid lg:grid-cols-2 gap-12 items-center pt-16 pb-20">
                    <div className="flex flex-col gap-6 fade-up">
                        <span className="eyebrow-pill bg-white/70 self-start">About FunLearn</span>
                        <h1 className="display text-ink">Every student deserves to reach their <span className="text-secondary italic">full potential.</span></h1>
                        <p className="lead !text-ink/70 max-w-[560px]">
                            Our mission is to provide personalized, high-quality tutoring that builds both knowledge and
                            confidence, regardless of where a student is starting from.
                        </p>
                    </div>
                    <div className="relative fade-up" style={{ animationDelay: "120ms" }}>
                        <img src="/homepage-image.jpg" alt="A FunLearn tutor working with students" className="rounded-[36px] aspect-[5/4] object-cover object-[60%_50%] shadow-[0_40px_80px_-30px_rgba(20,22,28,0.45)]" />
                        <div className="glass float absolute -bottom-6 left-6 rounded-2xl px-5 py-4 shadow-xl">
                            <span className="font-serif text-[32px] leading-none text-secondary">2,000+</span>
                            <p className="text-sm text-muted">students supported</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------- Story ---------- */}
            <section className="section">
                <div className="container-x grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20">
                    <div className="flex flex-col gap-6 lg:sticky lg:top-28 self-start">
                        <SectionHeader align="left" eyebrow="Our story" title="Built by educators, for families" />
                        <Reveal as="blockquote" className="border-l-4 border-secondary pl-5 font-serif text-[24px] leading-snug text-ink">
                            “Our approach goes beyond improving grades.”
                        </Reveal>
                    </div>
                    <div className="flex flex-col gap-6 text-[19px] leading-relaxed text-ink/80">
                        <Reveal as="p">
                            At FunLearn, we believe that every student deserves the opportunity to reach their full academic
                            potential, regardless of their starting point. Founded by a group of educators, university
                            students, and lifelong learners who shared a passion for making education more accessible, our
                            mission is to provide personalized, high-quality tutoring that builds both knowledge and
                            confidence. What began as a small effort to help local students overcome academic challenges has
                            grown into a comprehensive tutoring service supporting learners from Grade 1 through Grade 12
                            across a wide range of subjects.
                        </Reveal>
                        <Reveal as="p">
                            Our approach goes beyond improving grades. We focus on helping students develop strong study
                            habits, critical thinking skills, and a genuine love of learning that will serve them throughout
                            their educational journey. Every student learns differently, which is why we carefully match
                            learners with tutors who can adapt their teaching style to individual needs, goals, and learning
                            preferences. Whether a student needs extra support in foundational subjects, preparation for
                            important exams, or enrichment beyond the classroom, our tutors are committed to creating a
                            supportive and encouraging environment where students can thrive.
                        </Reveal>
                        <Reveal as="p">
                            We are proud of our diverse team of tutors, who bring a wide range of academic backgrounds,
                            professional experiences, and perspectives to every session. United by a shared commitment to
                            student success, they work to inspire confidence, curiosity, and resilience in every learner they
                            meet. As we continue to grow, our mission remains the same: to empower students with the skills,
                            knowledge, and confidence they need to succeed in school and beyond.
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ---------- Values ---------- */}
            <section className="section bg-white">
                <div className="container-x flex flex-col gap-12">
                    <SectionHeader eyebrow="What we value" title="The principles behind every session" />
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {VALUES.map((v, i) => (
                            <Reveal key={v.title} delay={i * 80} className="rounded-3xl bg-surface p-7 flex flex-col gap-4 h-full">
                                <span className={`icon-tile ${i % 2 ? "icon-tile-blue" : ""}`}><v.icon size={22} /></span>
                                <h3 className="text-[24px] text-ink">{v.title}</h3>
                                <p className="text-muted leading-relaxed">{v.text}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------- Journey ---------- */}
            <section className="section">
                <div className="container-x max-w-[900px] flex flex-col gap-12">
                    <SectionHeader eyebrow="Our journey" title="From a small idea to a growing community" />
                    <ol className="relative flex flex-col gap-10 pl-2">
                        <div aria-hidden className="absolute left-[31px] top-4 bottom-4 w-0.5 bg-linear-to-b from-secondary to-primary" />
                        {JOURNEY.map((j, i) => (
                            <Reveal as="li" key={j.title} delay={i * 80} className="relative flex gap-6">
                                <span className="relative z-10 size-12 shrink-0 rounded-2xl bg-white border border-black/5 shadow-md text-secondary flex items-center justify-center">
                                    <j.icon size={22} />
                                </span>
                                <div className="card p-6 flex-1 flex flex-col gap-2">
                                    <span className="text-sm text-muted">Step {i + 1}</span>
                                    <h3 className="text-[24px] text-ink">{j.title}</h3>
                                    <p className="text-muted leading-relaxed">{j.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ---------- Team mosaic ---------- */}
            <section className="section !pt-0">
                <div className="container-x">
                    <Reveal className="card p-8 sm:p-12 grid lg:grid-cols-[1fr_1.3fr] gap-10 items-center">
                        <div className="flex flex-col gap-5">
                            <span className="eyebrow">Our team</span>
                            <h2 className="title text-ink">{tutors.length} tutors. Countless “aha!” moments.</h2>
                            <p className="lead">
                                A wide range of academic backgrounds, professional experiences, and perspectives, united by a
                                shared commitment to student success.
                            </p>
                            <Link to="/tutors" className="btn btn-primary self-start">
                                Meet the tutors <ArrowRightIcon size={18} />
                            </Link>
                        </div>
                        <div className="grid grid-cols-6 gap-2 sm:gap-3">
                            {tutors.map((t) => (
                                <img
                                    key={t.lastname}
                                    src={tutorImage(t)}
                                    alt={`${t.firstname} ${t.lastname}`}
                                    title={`${t.firstname} ${t.lastname}`}
                                    loading="lazy"
                                    className="aspect-square w-full rounded-2xl object-cover transition-transform duration-300 hover:scale-110 hover:z-10 relative hover:shadow-lg"
                                />
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            <CtaBand />
        </main>
    );
}
