import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

/**
 * A horizontally scrollable row with the scrollbar hidden. When the content
 * overflows, left/right arrow buttons appear on the side(s) that can scroll.
 */
export default function ScrollRow({
    children,
    label,
    className = "",
    innerClassName = "",
}: {
    children: ReactNode;
    label: string;
    className?: string;
    innerClassName?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [canLeft, setCanLeft] = useState(false);
    const [canRight, setCanRight] = useState(false);

    const update = useCallback(() => {
        const el = ref.current;
        if (!el) return;
        setCanLeft(el.scrollLeft > 1);
        setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }, []);

    // ResizeObserver fires once on observe, so this also sets the initial state.
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(update);
        ro.observe(el);
        Array.from(el.children).forEach((c) => ro.observe(c));
        return () => ro.disconnect();
    }, [update]);

    const scroll = (dir: -1 | 1) => {
        const el = ref.current;
        if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
    };

    const arrow = "absolute top-1/2 -translate-y-1/2 z-10 size-9 rounded-full bg-white text-ink border border-black/10 shadow-md flex items-center justify-center hover:bg-surface focus-ring fade-in";

    return (
        <div className={`relative min-w-0 ${className}`}>
            <div ref={ref} onScroll={update} className={`no-scrollbar overflow-x-auto ${innerClassName}`}>
                {children}
            </div>

            {canLeft && (
                <>
                    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-linear-to-r from-surface to-transparent" />
                    <button type="button" aria-label={`Scroll ${label} left`} onClick={() => scroll(-1)} className={`${arrow} left-0`}>
                        <ChevronLeftIcon size={18} />
                    </button>
                </>
            )}
            {canRight && (
                <>
                    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-linear-to-l from-surface to-transparent" />
                    <button type="button" aria-label={`Scroll ${label} right`} onClick={() => scroll(1)} className={`${arrow} right-0`}>
                        <ChevronRightIcon size={18} />
                    </button>
                </>
            )}
        </div>
    );
}
