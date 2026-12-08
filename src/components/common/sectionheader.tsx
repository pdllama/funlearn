import type { ReactNode } from "react";
import Reveal from "./reveal";

export default function SectionHeader({
    eyebrow,
    title,
    children,
    align = "center",
    light = false,
}: {
    eyebrow?: string;
    title: ReactNode;
    children?: ReactNode;
    align?: "center" | "left";
    light?: boolean;
}) {
    const centered = align === "center";
    return (
        <Reveal className={`flex flex-col gap-4 ${centered ? "items-center text-center mx-auto" : "items-start"} max-w-[720px]`}>
            {eyebrow && <span className={`eyebrow ${light ? "!text-white/80" : ""}`}>{eyebrow}</span>}
            <h2 className={`title ${light ? "text-white" : "text-ink"}`}>{title}</h2>
            {children && <p className={`lead ${light ? "!text-white/85" : ""}`}>{children}</p>}
        </Reveal>
    );
}
