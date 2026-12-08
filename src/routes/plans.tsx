import { useRef, useEffect, useState } from "react";
import { useLocation } from "react-router";
import PlanCard from "../components/common/cards/plancard";
import Reveal from "../components/common/reveal";
import SectionHeader from "../components/common/sectionheader";
import Faq from "../components/common/faq";
import CtaBand from "../components/common/ctaband";
import {
    BuildingIcon, CheckIcon, GraduationCapIcon, HeartIcon, LaptopIcon, ShieldCheckIcon,
} from "../components/common/icons";
import { BASE_RATE, money, perHour, planHours, plans, POPULAR_PLAN, type Modality } from "../data/helpers";
import { PLAN_FAQS } from "../data/content";

const GUARANTEES = [
    {
        icon: LaptopIcon,
        title: "Flexibility",
        text: "We do everything we can to accommodate our clients’ busy schedules and offer tutoring in different modalities, in-person or virtually. We are committed to providing service in a way that works for you.",
    },
    {
        icon: ShieldCheckIcon,
        title: "Expertise",
        text: "All our tutors are experts in the subject they tutor and have strong experience in tutoring. They have the knowledge to teach what they teach and the experience to adapt their style to each student.",
    },
    {
        icon: HeartIcon,
        title: "Special Needs",
        text: "Some children have more trouble learning within the education system. We believe this is a matter of finding the right teaching style. Most of our tutors are trained to teach in a way that just clicks.",
    },
];

export default function Plans() {
    const services_ref = useRef<HTMLDivElement>(null);
    const location = useLocation();
    const [modality, setModality] = useState<Modality>("in-person");

    useEffect(() => {
        if (location.state?.scrollToServices && services_ref.current) {
            const services = services_ref.current;
            services.scrollIntoView({ behavior: "smooth", block: "center" });
            const t = setTimeout(() => services.classList.add("services-flash"), 500);
            return () => clearTimeout(t);
        }
    }, [location.state]);

    return (
        <main>
            {/* ---------- Header ---------- */}
            <section className="relative overflow-hidden bg-linear-to-b from-primary to-surface">
                <div aria-hidden className="absolute inset-0 dot-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
                <div className="container-x relative pt-16 pb-10 flex flex-col items-center text-center gap-6 fade-up">
                    <span className="eyebrow-pill bg-white/70">Simple, transparent pricing</span>
                    <h1 className="display text-ink max-w-[820px]">Plans that grow with your child</h1>
                    <p className="lead max-w-[620px] !text-ink/70">
                        Start with pay-as-you-go or save up to {money(10)} on every hour with a package. No hidden fees,
                        no long-term contracts.
                    </p>
                    <div className="segmented" role="group" aria-label="Session type">
                        <button className={modality === "in-person" ? "active" : ""} aria-pressed={modality === "in-person"} onClick={() => setModality("in-person")}>
                            In-person
                        </button>
                        <button className={modality === "virtual" ? "active" : ""} aria-pressed={modality === "virtual"} onClick={() => setModality("virtual")}>
                            Virtual <span className="text-xs opacity-80">· save {money(BASE_RATE["in-person"] - BASE_RATE.virtual)}/h</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* ---------- Plan cards ---------- */}
            <section className="container-x pb-20">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {plans.map((p, i) => (
                        <Reveal key={p.plan_value} delay={(i % 3) * 80} className="h-full">
                            <PlanCard plan={p} modality={modality} popular={p.plan_value === POPULAR_PLAN} />
                        </Reveal>
                    ))}
                </div>
                <p className="text-center text-muted text-sm mt-8">
                    All prices in CAD. Package hours are valid for 12 months.
                </p>
            </section>

            {/* ---------- Comparison ---------- */}
            <section className="section bg-white">
                <div className="container-x flex flex-col gap-12">
                    <SectionHeader eyebrow="Compare" title="The more hours, the more you save">
                        Effective hourly rate for {modality === "in-person" ? "in-person" : "virtual"} sessions.
                    </SectionHeader>
                    <Reveal className="card overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left">
                            <thead>
                                <tr className="border-b border-black/5 text-muted text-sm uppercase tracking-wider">
                                    <th className="p-5 font-normal">Plan</th>
                                    <th className="p-5 font-normal">Hours</th>
                                    <th className="p-5 font-normal">Rate / hour</th>
                                    <th className="p-5 font-normal w-[40%]">Savings vs. pay-as-you-go</th>
                                </tr>
                            </thead>
                            <tbody>
                                {plans.map((p) => {
                                    const hours = planHours(p.plan_value);
                                    const rate = perHour(p, modality);
                                    const pct = Math.round(((BASE_RATE[modality] - rate) / BASE_RATE[modality]) * 100);
                                    const popular = p.plan_value === POPULAR_PLAN;
                                    return (
                                        <tr key={p.plan_value} className={`border-b border-black/5 last:border-0 ${popular ? "bg-secondary/5" : ""}`}>
                                            <td className="p-5 text-[18px]">
                                                {p.plan_title.replace(/ package/i, "")}
                                                {popular && <span className="chip !bg-secondary !text-white ml-2">Popular</span>}
                                            </td>
                                            <td className="p-5 text-muted">{hours ?? "Flexible"}</td>
                                            <td className="p-5 text-[18px]">{money(rate)}</td>
                                            <td className="p-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-2 flex-1 rounded-full bg-surface overflow-hidden">
                                                        <div className="h-full rounded-full bg-secondary transition-all duration-500" style={{ width: `${Math.max(pct * 5, 0)}%` }} />
                                                    </div>
                                                    <span className="text-sm text-muted w-14 text-right">{pct > 0 ? `${pct}%` : "—"}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </Reveal>
                </div>
            </section>

            {/* ---------- Service guarantee ---------- */}
            <section className="section">
                <div className="container-x">
                    <div ref={services_ref} className="relative overflow-hidden rounded-[32px] bg-secondary text-white px-6 py-14 sm:px-12 sm:py-16 scroll-mt-24">
                        <div aria-hidden className="absolute -top-24 -left-24 size-80 rounded-full bg-primary/25 blur-2xl" />
                        <div className="relative flex flex-col gap-12">
                            <SectionHeader light eyebrow="Our promise" title="Our Service Guarantee">
                                Every plan comes with the same commitment to quality, flexibility, and care.
                            </SectionHeader>
                            <div className="grid md:grid-cols-3 gap-5">
                                {GUARANTEES.map((g, i) => (
                                    <Reveal key={g.title} delay={i * 100} className="rounded-3xl bg-white/10 border border-white/15 p-7 flex flex-col gap-4 backdrop-blur-sm">
                                        <span className="size-12 rounded-2xl bg-white text-secondary flex items-center justify-center"><g.icon size={22} /></span>
                                        <h3 className="text-[26px]">{g.title}</h3>
                                        <p className="text-white/85 leading-relaxed">{g.text}</p>
                                    </Reveal>
                                ))}
                            </div>
                            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/90">
                                <span className="flex items-center gap-2"><GraduationCapIcon size={20} /> We teach from Grades 1–12</span>
                                <span className="flex items-center gap-2"><BuildingIcon size={20} /> In-person at 123 Easy Street</span>
                                <span className="flex items-center gap-2"><CheckIcon size={20} /> Free tutor re-matching</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ---------- FAQ ---------- */}
            <section className="section !pt-0">
                <div className="container-x max-w-[860px] flex flex-col gap-10">
                    <SectionHeader eyebrow="FAQ" title="Pricing questions" />
                    <Faq items={PLAN_FAQS} />
                </div>
            </section>

            <CtaBand title="Need more information?" text="Contact us with any questions, or to book a free consultation. We'll help you pick the right plan." />
        </main>
    );
}
