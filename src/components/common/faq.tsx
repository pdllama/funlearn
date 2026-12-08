import { useState } from "react";
import { ChevronDownIcon } from "./icons";
import Reveal from "./reveal";

export type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <div className="flex flex-col gap-3 w-full">
            {items.map((item, i) => {
                const isOpen = open === i;
                return (
                    <Reveal key={item.q} delay={i * 60} className="card !rounded-2xl overflow-hidden">
                        <button
                            className="focus-ring w-full flex items-center justify-between gap-6 text-left px-6 py-5"
                            aria-expanded={isOpen}
                            onClick={() => setOpen(isOpen ? null : i)}
                        >
                            <span className="text-[17px] font-medium text-ink">{item.q}</span>
                            <span
                                className={`shrink-0 size-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                    isOpen ? "bg-secondary text-white rotate-180" : "bg-surface text-ink"
                                }`}
                            >
                                <ChevronDownIcon size={18} />
                            </span>
                        </button>
                        <div
                            className="grid transition-[grid-template-rows] duration-300 ease-out"
                            style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                        >
                            <div className="overflow-hidden">
                                <p className="px-6 pb-6 text-muted text-[17px] leading-relaxed">{item.a}</p>
                            </div>
                        </div>
                    </Reveal>
                );
            })}
        </div>
    );
}
