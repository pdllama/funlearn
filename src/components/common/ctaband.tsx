import { useNavigate } from "react-router";
import { useContact } from "../../contact";
import { ArrowRightIcon, PhoneIcon } from "./icons";
import Reveal from "./reveal";

export default function CtaBand({
    title = "Ready to find the right tutor?",
    text = "Book a free, no-pressure consultation. We'll learn about your child and match them with a tutor who fits.",
}: {
    title?: string;
    text?: string;
}) {
    const openContact = useContact();
    const navigate = useNavigate();

    return (
        <section className="section !pt-0">
            <div className="container-x">
                <Reveal className="relative overflow-hidden rounded-[32px] bg-secondary px-6 py-14 sm:px-14 sm:py-16 text-white">
                    <div aria-hidden className="absolute -top-24 -right-24 size-80 rounded-full bg-primary/30 blur-2xl" />
                    <div aria-hidden className="absolute -bottom-32 -left-16 size-72 rounded-full bg-secondary-lighter/40 blur-2xl" />
                    <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                        <div className="flex flex-col gap-4 max-w-[600px]">
                            <h2 className="title text-white">{title}</h2>
                            <p className="lead !text-white/85">{text}</p>
                            <p className="flex items-center gap-2 text-white/80">
                                <PhoneIcon size={18} /> Prefer to talk? Call us at 613-123-4567
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                            <button className="btn btn-white btn-lg" onClick={openContact}>
                                Book a free consultation <ArrowRightIcon size={18} />
                            </button>
                            <button className="btn btn-ghost-light btn-lg" onClick={() => navigate("/plans")}>
                                See plans
                            </button>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
