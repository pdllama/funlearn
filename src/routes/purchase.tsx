import { useState, type FormEvent, type ReactNode } from "react"
import { Link, useLocation, useParams } from "react-router"
import TextInput from "../components/common/input/textinput"
import Select from "../components/common/select/select"
import LoadingSpinner from "../components/common/loaders/spinner"
import {
    ArrowLeftIcon, ArrowRightIcon, BuildingIcon, CheckIcon, CreditCardIcon, LockIcon, PhoneIcon, MapPinIcon,
} from "../components/common/icons"
import { BASE_RATE, findPlan, money, perHour, planHours, planPrice, type Modality } from "../data/helpers"

type FormState = {
    fname: string, lname: string, phone_number: string, email: string,
    sname: string, grade_level: string, subject: string,
    schedule: string[], other: string
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const WEEKEND = ['Sat', 'Sun']
const GRADES = Array.from({ length: 12 }, (_, i) => ({ label: `Grade ${i + 1}`, value: `${i + 1}` }))

const STEPS = ['Your details', 'Student & schedule', 'Payment']

/* Small input formatters for the card fields. */
const formatCard = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

export default function Purchase() {

    const { package_name } = useParams()
    const location = useLocation()
    const plan = findPlan(package_name)

    const [step, setStep] = useState(0)
    const [done, setDone] = useState(false)
    const [busy, setBusy] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [modality, setModality] = useState<Modality>(location.state?.modality === 'virtual' ? 'virtual' : 'in-person')
    const [form, setForm] = useState<FormState>({ fname: '', lname: '', phone_number: '', email: '', sname: '', grade_level: '', subject: '', schedule: [], other: '' })
    const [payment, setPayment] = useState({ method: 'online' as 'online' | 'in-person', cardholderName: '', ccNum: '', expDate: '', secCode: '' })

    if (!plan) {
        return (
            <main className='container-x section flex flex-col items-center text-center gap-5'>
                <span className='eyebrow'>Plan not found</span>
                <h1 className='title'>We couldn't find that plan.</h1>
                <Link to='/plans' className='btn btn-primary'>Browse plans</Link>
            </main>
        )
    }

    const hours = planHours(plan.plan_value)
    const price = planPrice(plan, modality)
    const rate = perHour(plan, modality)
    const set = (patch: Partial<FormState>) => setForm({ ...form, ...patch })
    const toggleSlot = (slot: string) =>
        set({ schedule: form.schedule.includes(slot) ? form.schedule.filter(s => s !== slot) : [...form.schedule, slot] })

    const validate = () => {
        const e: Record<string, string> = {}
        if (step === 0) {
            if (!form.fname.trim()) e.fname = 'Please enter your first name'
            if (!form.lname.trim()) e.lname = 'Please enter your last name'
            if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid e-mail'
        }
        if (step === 1) {
            if (!form.sname.trim()) e.sname = "Please enter the student's name"
            if (!form.schedule.length) e.schedule = 'Pick at least one time slot'
        }
        if (step === 2 && payment.method === 'online') {
            if (!payment.cardholderName.trim()) e.cardholderName = 'Required'
            if (payment.ccNum.replace(/\s/g, '').length < 13) e.ccNum = 'Enter a valid card number'
            if (!/^\d{2}\/\d{2}$/.test(payment.expDate)) e.expDate = 'MM/YY'
            if (payment.secCode.length < 3) e.secCode = '3–4 digits'
        }
        setErrors(e)
        return !Object.keys(e).length
    }

    const next = (e: FormEvent) => {
        e.preventDefault()
        if (!validate()) return
        window.scrollTo({ top: 0, behavior: 'smooth' })
        if (step < STEPS.length - 1) { setStep(step + 1); return }
        setBusy(true)
        setTimeout(() => { setBusy(false); setDone(true) }, 1600)
    }

    const back = () => { setErrors({}); setStep(step - 1) }

    return (
        <main className='container-x pt-10 pb-24'>
            {/* ---------- Header ---------- */}
            <nav aria-label='Breadcrumb' className='text-sm text-muted flex items-center gap-2 mb-4'>
                <Link to='/plans' className='hover:text-secondary'>Plans</Link>
                <span>/</span>
                <span className='text-ink'>{plan.plan_title.replace(/package/i, 'Package')}</span>
            </nav>
            <div className='flex flex-col gap-3 mb-10'>
                <h1 className='title text-ink'>{done ? "You're all set!" : 'Purchase tutoring services'}</h1>
                {!done && <p className='lead max-w-[640px]'>Enter the information below to get started. You can choose to pay online, or pay in person at our location.</p>}
            </div>

            <div className='grid lg:grid-cols-[1fr_380px] gap-8 items-start'>
                <div className='flex flex-col gap-6 min-w-0'>
                    {/* ---------- Stepper ---------- */}
                    {!done &&
                        <ol className='card !rounded-2xl p-3 flex sm:grid sm:grid-cols-3 gap-2'>
                            {STEPS.map((s, i) => {
                                const state = i < step ? 'done' : i === step ? 'current' : 'todo'
                                return (
                                    <li key={s} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${state === 'current' ? 'bg-secondary/10 flex-1' : ''}`} aria-current={state === 'current' ? 'step' : undefined}>
                                        <span className={`size-8 shrink-0 rounded-full flex items-center justify-center text-sm transition-colors ${
                                            state === 'todo' ? 'bg-surface text-muted' : 'bg-secondary text-white'
                                        }`}>
                                            {state === 'done' ? <CheckIcon size={16} strokeWidth={3} /> : i + 1}
                                        </span>
                                        <span className={`${state === 'current' ? 'block' : 'hidden sm:block'} whitespace-nowrap text-[15px] ${state === 'todo' ? 'text-muted' : 'text-ink'}`}>{s}</span>
                                    </li>
                                )
                            })}
                        </ol>
                    }

                    {/* ---------- Step content ---------- */}
                    <div className='card p-6 sm:p-8'>
                        {busy ? <LoadingSpinner label='Processing your enrolment' /> :
                        done ? <Confirmation name={form.fname} student={form.sname} method={payment.method} /> :
                        <form key={step} className='flex flex-col gap-6 fade-up' onSubmit={next} noValidate>

                            {step === 0 && <>
                                <StepHeading title='Parent / guardian details' text="We'll use this to confirm your enrolment and schedule sessions." />
                                <div className='grid sm:grid-cols-2 gap-5'>
                                    <TextInput label='First name' autoComplete='given-name' value={form.fname} handler={v => set({ fname: v })} error={errors.fname} />
                                    <TextInput label='Last name' autoComplete='family-name' value={form.lname} handler={v => set({ lname: v })} error={errors.lname} />
                                    <TextInput label='Phone number' type='tel' autoComplete='tel' placeholder='613-555-0123' value={form.phone_number} handler={v => set({ phone_number: v })} />
                                    <TextInput label='E-mail' type='email' autoComplete='email' placeholder='you@example.com' value={form.email} handler={v => set({ email: v })} error={errors.email} />
                                </div>
                            </>}

                            {step === 1 && <>
                                <StepHeading title='About the student' text='Help us find the perfect tutor match.' />
                                <div className='grid sm:grid-cols-2 gap-5'>
                                    <TextInput label="Student's name" value={form.sname} handler={v => set({ sname: v })} error={errors.sname} />
                                    <div className='flex flex-col gap-1.5'>
                                        <label htmlFor='grade-select' className='field-label'>Grade level</label>
                                        <Select id='grade-select' options={[{ label: 'Select a grade', value: '' }, ...GRADES]} value={form.grade_level} onChange={v => set({ grade_level: v })} />
                                    </div>
                                    <TextInput className='sm:col-span-2' label='Subject(s)' placeholder='e.g. Math, French reading' value={form.subject} handler={v => set({ subject: v })} />
                                </div>

                                <fieldset className='flex flex-col gap-4'>
                                    <div>
                                        <legend className='field-label'>Availability</legend>
                                        <p className='text-sm text-muted'>Select the times the student is free.</p>
                                    </div>
                                    <div className='rounded-2xl border border-black/5 bg-surface/60 p-4 flex flex-col gap-4'>
                                        <SlotRow label='Weekday evenings'>
                                            {WEEKDAYS.map(d => <Slot key={d} label={d} active={form.schedule.includes(d)} onClick={() => toggleSlot(d)} />)}
                                        </SlotRow>
                                        {WEEKEND.map(d => (
                                            <SlotRow key={d} label={d === 'Sat' ? 'Saturday' : 'Sunday'}>
                                                <Slot label='Day' active={form.schedule.includes(`${d}-day`)} onClick={() => toggleSlot(`${d}-day`)} />
                                                <Slot label='Evening' active={form.schedule.includes(`${d}-evening`)} onClick={() => toggleSlot(`${d}-evening`)} />
                                            </SlotRow>
                                        ))}
                                    </div>
                                    {errors.schedule && <p className='text-sm text-orange-700'>{errors.schedule}</p>}
                                </fieldset>

                                <TextInput
                                    label='Other concerns'
                                    hint='Anything we should know? e.g. special needs, upcoming tests'
                                    textarea rows={4} maxLength={1500}
                                    value={form.other} handler={v => set({ other: v })}
                                />
                            </>}

                            {step === 2 && <>
                                <StepHeading title='Payment' text='Pay securely online by credit card, or pay in person at our location.' />
                                <div className='grid sm:grid-cols-2 gap-3' role='radiogroup' aria-label='Payment method'>
                                    <PayOption
                                        active={payment.method === 'online'} onClick={() => setPayment({ ...payment, method: 'online' })}
                                        icon={<CreditCardIcon />} title='Pay online' text='Credit card only'
                                    />
                                    <PayOption
                                        active={payment.method === 'in-person'} onClick={() => setPayment({ ...payment, method: 'in-person' })}
                                        icon={<BuildingIcon />} title='Pay in person' text='At 123 Easy Street'
                                    />
                                </div>

                                {payment.method === 'online' ?
                                    <div key='online' className='grid grid-cols-2 gap-5 fade-up'>
                                        <TextInput className='col-span-2' label='Cardholder name' autoComplete='cc-name' value={payment.cardholderName} handler={v => setPayment({ ...payment, cardholderName: v })} error={errors.cardholderName} />
                                        <TextInput className='col-span-2' label='Card number' autoComplete='cc-number' inputMode='numeric' placeholder='1234 5678 9012 3456' value={payment.ccNum} handler={v => setPayment({ ...payment, ccNum: formatCard(v) })} error={errors.ccNum} />
                                        <TextInput label='Expiry' autoComplete='cc-exp' inputMode='numeric' placeholder='MM/YY' value={payment.expDate} handler={v => setPayment({ ...payment, expDate: formatExpiry(v) })} error={errors.expDate} />
                                        <TextInput label='Security code' autoComplete='cc-csc' inputMode='numeric' placeholder='CVC' value={payment.secCode} handler={v => setPayment({ ...payment, secCode: v.replace(/\D/g, '').slice(0, 4) })} error={errors.secCode} />
                                        <p className='col-span-2 text-sm text-muted flex items-center gap-2'><LockIcon size={15} /> Prototype: no payment is actually processed.</p>
                                    </div> :
                                    <div key='in-person' className='rounded-2xl bg-primary-light p-5 flex gap-4 items-start fade-up'>
                                        <MapPinIcon className='text-primary-darker shrink-0 mt-0.5' />
                                        <p className='text-ink/80'>You can head over to <span className='text-ink'>123 Easy Street</span> to pay in person. We'll hold your spot and contact you to confirm your first session.</p>
                                    </div>
                                }
                            </>}

                            <div className='flex items-center justify-between gap-3 pt-4 border-t border-black/5'>
                                {step > 0 ?
                                    <button type='button' className='btn btn-outline' onClick={back}><ArrowLeftIcon size={18} /> Back</button> :
                                    <Link to='/plans' className='btn btn-outline'><ArrowLeftIcon size={18} /> Plans</Link>
                                }
                                <button type='submit' className='btn btn-primary'>
                                    {step < STEPS.length - 1 ? <>Continue <ArrowRightIcon size={18} /></> :
                                        payment.method === 'online' ? `Pay ${money(price)}` : 'Complete enrolment'}
                                </button>
                            </div>
                        </form>
                        }
                    </div>
                </div>

                {/* ---------- Order summary ---------- */}
                <aside className='card overflow-hidden lg:sticky lg:top-24'>
                    <div className='relative h-[140px]'>
                        <img src={`/plans/${plan.plan_value}.jpg`} alt='' className='size-full object-cover' />
                        <div aria-hidden className='absolute inset-0 bg-linear-to-t from-black/60 to-transparent' />
                        <div className='absolute bottom-4 left-5 text-white'>
                            <p className='text-sm text-white/80'>Order summary</p>
                            <p className='font-serif text-[24px] leading-tight'>{plan.plan_title.replace(/package/i, 'Package')}</p>
                        </div>
                    </div>
                    <div className='p-6 flex flex-col gap-5'>
                        <div className='segmented w-full grid grid-cols-2 !shadow-none' role='group' aria-label='Session type'>
                            {(['in-person', 'virtual'] as Modality[]).map(m => (
                                <button key={m} type='button' disabled={done} className={modality === m ? 'active' : ''} aria-pressed={modality === m} onClick={() => setModality(m)}>
                                    {m === 'in-person' ? 'In-person' : 'Virtual'}
                                </button>
                            ))}
                        </div>
                        <dl className='flex flex-col gap-3 text-[15px]'>
                            <Row label='Hours'>{hours ?? 'Pay as you go'}</Row>
                            <Row label='Rate'>{money(rate)}/hour</Row>
                            {hours && <Row label='You save'><span className='text-secondary'>{money((BASE_RATE[modality] - rate) * hours)}</span></Row>}
                        </dl>
                        <div className='flex items-end justify-between border-t border-black/5 pt-4'>
                            <span className='text-muted'>{hours ? 'Total' : 'Per hour'}</span>
                            <span key={price} className='font-serif text-[36px] leading-none text-ink fade-up'>{money(price)}</span>
                        </div>
                        <ul className='flex flex-col gap-2 text-sm text-muted'>
                            {['Free tutor matching', 'Free re-match if it’s not a fit', 'Progress updates for parents'].map(x => (
                                <li key={x} className='flex items-center gap-2'><CheckIcon size={16} className='text-secondary' /> {x}</li>
                            ))}
                        </ul>
                        <a href='tel:6131234567' className='rounded-2xl bg-surface p-4 flex items-center gap-3 hover:bg-primary-light transition-colors'>
                            <PhoneIcon size={18} className='text-secondary' />
                            <span className='text-sm'>Questions? Call <span className='text-ink'>613-123-4567</span></span>
                        </a>
                    </div>
                </aside>
            </div>
        </main>
    )
}

/* ---------- Small pieces ---------- */

function StepHeading({ title, text }: { title: string, text: string }) {
    return (
        <div className='flex flex-col gap-1'>
            <h2 className='text-[28px] leading-tight text-ink'>{title}</h2>
            <p className='text-muted'>{text}</p>
        </div>
    )
}

function SlotRow({ label, children }: { label: string, children: ReactNode }) {
    return (
        <div className='flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4'>
            <span className='sm:w-[150px] shrink-0 text-[15px] text-ink/80'>{label}</span>
            <div className='flex flex-wrap gap-2'>{children}</div>
        </div>
    )
}

function Slot({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
    return (
        <button type='button' className={`toggle-pill min-w-[64px] ${active ? 'active' : ''}`} aria-pressed={active} onClick={onClick}>
            {label}
        </button>
    )
}

function PayOption({ active, onClick, icon, title, text }: { active: boolean, onClick: () => void, icon: ReactNode, title: string, text: string }) {
    return (
        <button
            type='button' role='radio' aria-checked={active} onClick={onClick}
            className={`focus-ring rounded-2xl border-2 p-4 flex items-center gap-4 text-left transition-colors ${
                active ? 'border-secondary bg-secondary/5' : 'border-black/10 hover:border-black/20 bg-white'
            }`}
        >
            <span className={`icon-tile shrink-0 ${active ? '' : 'icon-tile-blue'}`}>{icon}</span>
            <span className='flex flex-col'>
                <span className='text-[18px] text-ink'>{title}</span>
                <span className='text-sm text-muted'>{text}</span>
            </span>
            <span className={`ml-auto size-5 rounded-full border-2 ${active ? 'border-secondary bg-secondary shadow-[inset_0_0_0_3px_white]' : 'border-black/20'}`} />
        </button>
    )
}

function Row({ label, children }: { label: string, children: ReactNode }) {
    return (
        <div className='flex justify-between gap-4'>
            <dt className='text-muted'>{label}</dt>
            <dd className='text-ink'>{children}</dd>
        </div>
    )
}

function Confirmation({ name, student, method }: { name: string, student: string, method: 'online' | 'in-person' }) {
    return (
        <div className='flex flex-col items-center text-center gap-5 py-6 fade-up'>
            <span className='size-16 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg shadow-secondary/40'>
                <CheckIcon size={32} strokeWidth={2.5} />
            </span>
            <h2 className='text-[32px] leading-tight'>{method === 'online' ? 'Payment received!' : 'Enrolment received!'}</h2>
            <p className='text-muted max-w-[480px]'>
                Thank you{name ? `, ${name}` : ''}! {method === 'online'
                    ? 'You will receive a follow-up within 24 hours to discuss scheduling and plans.'
                    : 'Head over to 123 Easy Street to pay whenever is convenient. We will follow up within 24 hours to discuss scheduling.'}
                {' '}You can also give us a call at 613-123-4567 to discuss immediately!
            </p>
            <div className='w-full max-w-[480px] rounded-2xl bg-surface p-5 text-left flex flex-col gap-3'>
                <p className='text-sm uppercase tracking-widest text-muted'>What happens next</p>
                {[
                    `We review ${student ? `${student}'s` : 'your child’s'} needs and schedule`,
                    'We match them with the best-fit tutor',
                    'You confirm the first session time',
                ].map((s, i) => (
                    <p key={s} className='flex items-center gap-3'>
                        <span className='size-7 shrink-0 rounded-full bg-white text-secondary text-sm flex items-center justify-center'>{i + 1}</span>
                        {s}
                    </p>
                ))}
            </div>
            <div className='flex flex-col sm:flex-row gap-3'>
                <Link to='/' className='btn btn-primary'>Back to home</Link>
                <Link to='/tutors' className='btn btn-outline'>Browse tutors</Link>
            </div>
        </div>
    )
}
