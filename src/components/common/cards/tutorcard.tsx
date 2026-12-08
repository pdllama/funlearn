import { ArrowRightIcon, GraduationCapIcon } from "../icons"
import { tutorGradeRange, tutorImage, tutorIntro, type Tutor } from "../../../data/helpers"

export default function TutorCard({ tutor, onOpen }: { tutor: Tutor, onOpen: () => void }) {

    return (
        <article className='card card-hover group flex flex-col overflow-hidden h-full'>
            <button onClick={onOpen} className='focus-ring relative aspect-[4/3] overflow-hidden text-left' aria-label={`View ${tutor.firstname} ${tutor.lastname}'s profile`}>
                <img
                    src={tutorImage(tutor)}
                    alt=''
                    loading='lazy'
                    className='size-full object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105'
                />
                <span className='absolute bottom-3 left-3 glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm text-ink'>
                    <GraduationCapIcon size={15} className='text-secondary' /> {tutorGradeRange(tutor)}
                </span>
            </button>
            <div className='flex flex-col gap-3 p-5 flex-1'>
                <h3 className='text-[24px] leading-tight text-ink'>{tutor.firstname} {tutor.lastname}</h3>
                <div className='flex flex-wrap gap-1.5'>
                    {tutor.subjects.map(s => <span key={s} className='chip'>{s}</span>)}
                </div>
                <p className='text-muted text-[15px] leading-relaxed line-clamp-3'>{tutorIntro(tutor)}</p>
                <button onClick={onOpen} className='mt-auto pt-2 inline-flex items-center gap-1.5 text-secondary hover:text-secondary-darker w-fit'>
                    View profile <ArrowRightIcon size={16} className='transition-transform group-hover:translate-x-1' />
                </button>
            </div>
        </article>
    )
}
