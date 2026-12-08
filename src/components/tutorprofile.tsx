import { useNavigate } from "react-router";
import ModalWrapper from "./common/modal/modalwrapper";
import { CalendarIcon, GraduationCapIcon, LaptopIcon, MapPinIcon } from "./common/icons";
import { tutorCategories, tutorGradeRange, tutorImage, type Tutor } from "../data/helpers";
import { useContact } from "../contact";

export default function TutorProfile({ tutor, onClose }: { tutor: Tutor | null; onClose: () => void }) {
    const navigate = useNavigate();
    const openContact = useContact();

    return (
        <ModalWrapper open={!!tutor} handleClose={onClose} variant="center" label="Tutor profile">
            {tutor && (
                <div className="bg-white rounded-[28px] overflow-hidden w-[calc(100vw-32px)] max-w-[860px] max-h-[calc(100dvh-32px)] overflow-y-auto grid md:grid-cols-[320px_1fr]">
                    <div className="relative md:h-full aspect-[4/3] md:aspect-auto">
                        <img src={tutorImage(tutor)} alt={`${tutor.firstname} ${tutor.lastname}`} className="size-full object-cover" />
                    </div>
                    <div className="p-7 sm:p-9 flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <span className="eyebrow">{tutorCategories(tutor).join(" · ")} tutor</span>
                            <h2 className="text-[38px] leading-tight text-ink">{tutor.firstname} {tutor.lastname}</h2>
                        </div>
                        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-muted">
                            <span className="inline-flex items-center gap-1.5"><GraduationCapIcon size={17} className="text-secondary" /> {tutorGradeRange(tutor)}</span>
                            <span className="inline-flex items-center gap-1.5"><MapPinIcon size={17} className="text-secondary" /> In-person</span>
                            <span className="inline-flex items-center gap-1.5"><LaptopIcon size={17} className="text-secondary" /> Virtual</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {tutor.subjects.map((s) => <span key={s} className="chip">{s}</span>)}
                        </div>
                        <p className="text-ink/80 text-[17px] leading-relaxed">{tutor.blurb}</p>
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <button className="btn btn-primary" onClick={() => { onClose(); openContact(); }}>
                                <CalendarIcon size={18} /> Book a free consultation
                            </button>
                            <button className="btn btn-outline" onClick={() => { onClose(); navigate("/plans"); }}>
                                See plans
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </ModalWrapper>
    );
}
