import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { MenuIcon, XIcon } from "./components/common/icons";

const LINKS = [
    { to: "/plans", label: "Plans" },
    { to: "/tutors", label: "Tutors" },
    { to: "/about-us", label: "About Us" },
];

export default function Navbar({ openContact }: { openContact: () => void }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `relative px-4 py-2 rounded-full text-[15px] font-medium transition-colors ${
            isActive ? "text-secondary-darker bg-white/70" : "text-ink/80 hover:text-ink hover:bg-white/50"
        }`;

    return (
        <header
            className={`sticky top-0 z-40 transition-all duration-300 ${
                scrolled || menuOpen ? "bg-primary/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(20,22,28,0.25)]" : "bg-primary"
            }`}
        >
            <nav className="container-x h-[72px] flex items-center justify-between gap-6" aria-label="Main">
                <Link to="/" className="flex items-center gap-2.5 font-serif text-[30px] leading-none text-secondary hover:text-secondary-darker transition-colors">
                    <span aria-hidden className="size-9 rounded-xl bg-secondary text-white text-[22px] flex items-center justify-center shadow-sm">F</span>
                    FunLearn
                </Link>

                <div className="hidden md:flex items-center gap-1">
                    {LINKS.map((l) => (
                        <NavLink key={l.to} to={l.to} className={linkClass}>
                            {l.label}
                        </NavLink>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-3">
                    <a href="tel:6131234567" className="text-ink/70 hover:text-ink text-[15px] hidden lg:inline">613-123-4567</a>
                    <button className="btn btn-primary btn-sm" onClick={openContact}>Contact Us</button>
                </div>

                <button
                    className="md:hidden focus-ring size-11 rounded-full flex items-center justify-center bg-white/60 text-ink"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <XIcon size={22} /> : <MenuIcon size={22} />}
                </button>
            </nav>

            {menuOpen && (
                <div className="md:hidden container-x pb-6 flex flex-col gap-1 fade-in">
                    {LINKS.map((l) => (
                        <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setMenuOpen(false)}>
                            {l.label}
                        </NavLink>
                    ))}
                    <button className="btn btn-primary mt-3" onClick={() => { setMenuOpen(false); openContact(); }}>
                        Contact Us
                    </button>
                </div>
            )}
        </header>
    );
}
