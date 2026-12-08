import { useNavigate } from "react-router"
import { ArrowRightIcon, CheckIcon, SparklesIcon } from "../icons"
import { BASE_RATE, money, perHour, planHours, planPrice, type Modality, type Plan } from "../../../data/helpers"

export default function PlanCard({ plan, modality, popular = false }: { plan: Plan, modality: Modality, popular?: boolean }) {

    const navigate = useNavigate()
    const hours = planHours(plan.plan_value)
    const price = planPrice(plan, modality)
    const rate = perHour(plan, modality)
    const savings = hours ? (BASE_RATE[modality] - rate) * hours : 0

    const features = [
        hours ? `${hours} hours of 1-on-1 tutoring` : 'Book hour by hour, no commitment',
        hours ? `Save ${money(plan.save_per_hour_amt ?? 0)} on every hour` : 'Pay bi-weekly or monthly',
        'Matched with a subject expert',
        'Progress check-ins with parents',
    ]

    return (
        <article
            className={`card card-hover relative flex flex-col overflow-hidden h-full ${
                popular ? 'ring-2 ring-secondary shadow-[0_24px_60px_-24px_rgba(72,145,67,0.6)]' : ''
            }`}
        >
            <div className='relative h-[150px] overflow-hidden'>
                <img src={`/plans/${plan.plan_value}.jpg`} alt='' className='size-full object-cover' loading='lazy' />
                <div aria-hidden className='absolute inset-0 bg-linear-to-t from-black/40 to-transparent' />
                {popular &&
                    <span className='absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-secondary text-white text-sm px-3 py-1.5 shadow'>
                        <SparklesIcon size={14} /> Most popular
                    </span>
                }
                {plan.save_per_hour_amt &&
                    <span className='absolute bottom-4 left-4 rounded-full bg-white text-secondary-darker text-sm px-3 py-1'>
                        Save {money(plan.save_per_hour_amt)}/hour
                    </span>
                }
            </div>

            <div className='flex flex-col gap-5 p-6 flex-1'>
                <div className='flex flex-col gap-2'>
                    <h3 className='text-[26px] leading-tight text-ink'>{plan.plan_title.replace(/package/i, 'Package')}</h3>
                    <p className='text-muted text-[15px] leading-relaxed'>{plan.plan_desc}</p>
                </div>

                <div className='flex items-end gap-2'>
                    <span key={`${modality}-${price}`} className='font-serif text-[44px] leading-none text-ink fade-up'>{money(price)}</span>
                    <span className='text-muted mb-1'>{hours ? 'total' : '/ hour'}</span>
                </div>
                {hours ?
                    <p className='-mt-3 text-sm text-muted'>
                        {money(rate)}/hour · <span className='text-secondary'>you save {money(savings)}</span>
                    </p> :
                    <p className='-mt-3 text-sm text-muted'>Flexible, short-term arrangement</p>
                }

                <ul className='flex flex-col gap-2.5 text-[15px]'>
                    {features.map(f => (
                        <li key={f} className='flex items-start gap-2.5'>
                            <span className='mt-0.5 size-5 shrink-0 rounded-full bg-secondary/10 text-secondary flex items-center justify-center'><CheckIcon size={13} strokeWidth={3} /></span>
                            {f}
                        </li>
                    ))}
                </ul>

                <button
                    className={`btn w-full mt-auto ${popular ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => navigate(`/plans/${plan.plan_value}/purchase`, { state: { modality } })}
                >
                    Get started <ArrowRightIcon size={18} />
                </button>
            </div>
        </article>
    )
}
