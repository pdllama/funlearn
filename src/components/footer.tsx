import { Link } from "react-router";
import { useContact } from "../contact";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "./common/icons";

export default function Footer() {
    const openContact = useContact();

    return (
        <footer className="bg-ink text-white/70">
            <div className="container-x py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                <div className="flex flex-col gap-4 max-w-[320px]">
                    <Link to="/" className="font-serif text-[32px] text-white">
                        Fun<span className="text-secondary-lighter">Learn</span>
                    </Link>
                    <p className="leading-relaxed">
                        Personalized, in-person and virtual tutoring for students in Grades 1–12. Learning that builds
                        confidence, and is actually fun.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="text-white text-lg mb-1">Explore</h3>
                    <Link to="/plans" className="hover:text-white transition-colors">Plans &amp; pricing</Link>
                    <Link to="/tutors" className="hover:text-white transition-colors">Our tutors</Link>
                    <Link to="/about-us" className="hover:text-white transition-colors">About us</Link>
                    <button onClick={openContact} className="text-left hover:text-white transition-colors">Contact us</button>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="text-white text-lg mb-1">Subjects</h3>
                    <Link to="/tutors?subject=Math" className="hover:text-white transition-colors">Math</Link>
                    <Link to="/tutors?subject=Science" className="hover:text-white transition-colors">Science</Link>
                    <Link to="/tutors?subject=English" className="hover:text-white transition-colors">English &amp; Reading</Link>
                    <Link to="/tutors?subject=Computer+Science" className="hover:text-white transition-colors">Computer Science</Link>
                </div>

                <div className="flex flex-col gap-3">
                    <h3 className="text-white text-lg mb-1">Visit or reach us</h3>
                    <p className="flex items-start gap-3"><MapPinIcon size={18} className="mt-0.5 shrink-0" /> 123 Easy Street</p>
                    <p className="flex items-start gap-3"><PhoneIcon size={18} className="mt-0.5 shrink-0" /> 613-123-4567</p>
                    <p className="flex items-start gap-3"><MailIcon size={18} className="mt-0.5 shrink-0" /> hello@funlearn.example</p>
                    <p className="flex items-start gap-3"><ClockIcon size={18} className="mt-0.5 shrink-0" /> Mon–Fri 3–9pm · Sat–Sun 9am–6pm</p>
                </div>
            </div>
            <div className="border-t border-white/10">
                <div className="container-x py-6 flex flex-col sm:flex-row justify-between gap-2 text-sm text-white/50">
                    <p>© {new Date().getFullYear()} FunLearn Tutoring. Prototype site.</p>
                    <p>Made for curious minds, Grades 1–12.</p>
                </div>
            </div>
        </footer>
    );
}
