import { useState, type FormEvent } from "react"
import TextInput from "../common/input/textinput"
import ModalWrapper from "../common/modal/modalwrapper"
import LoadingSpinner from "../common/loaders/spinner"
import { CheckIcon, ClockIcon, MapPinIcon, PhoneIcon } from "../common/icons"

const EMPTY = { fname: '', lname: '', phone_number: '', email: '', topic: 'consultation', help: '' }

const TOPICS = [
    { value: 'consultation', label: 'Free consultation' },
    { value: 'plans', label: 'Plans & pricing' },
    { value: 'tutor', label: 'A specific tutor' },
    { value: 'other', label: 'Something else' },
]

export default function ContactModal({ open, handleClose }: { open: boolean, handleClose: () => void }) {

    const [form, setForm] = useState(EMPTY)
    const [status, setStatus] = useState<'form' | 'sending' | 'sent'>('form')

    const submit = (e: FormEvent) => {
        e.preventDefault()
        setStatus('sending')
        setTimeout(() => setStatus('sent'), 1400)
    }

    const close = () => {
        handleClose()
        // Reset after the drawer has closed so the next open starts fresh.
        if (status === 'sent') setTimeout(() => { setForm(EMPTY); setStatus('form') }, 300)
    }

    return (
        <ModalWrapper open={open} handleClose={close} variant='drawer' label='Contact us'>
            <div className='bg-surface h-full w-screen sm:w-[480px] overflow-y-auto'>
                <div className='bg-primary px-7 pt-10 pb-8 flex flex-col gap-3'>
                    <span className='eyebrow !text-primary-darker'>Get in touch</span>
                    <h2 className='text-[36px] leading-tight text-ink'>Let's talk about your child's learning</h2>
                    <p className='text-ink/70'>Questions, concerns, or ready to book a free consultation? We'll get back to you within 24 hours.</p>
                </div>

                <div className='px-7 py-6 grid grid-cols-1 xs:grid-cols-3 gap-3 text-sm'>
                    <div className='card !rounded-2xl p-3 flex flex-col gap-1'><PhoneIcon size={18} className='text-secondary' /><span className='text-muted'>Call</span><span>613-123-4567</span></div>
                    <div className='card !rounded-2xl p-3 flex flex-col gap-1'><MapPinIcon size={18} className='text-secondary' /><span className='text-muted'>Visit</span><span>123 Easy St.</span></div>
                    <div className='card !rounded-2xl p-3 flex flex-col gap-1'><ClockIcon size={18} className='text-secondary' /><span className='text-muted'>Reply</span><span>Within 24h</span></div>
                </div>

                <div className='px-7 pb-10'>
                    {status === 'sending' ? <LoadingSpinner label='Sending your message' /> :
                    status === 'sent' ?
                    <div className='card p-8 flex flex-col items-center text-center gap-4 fade-up'>
                        <span className='size-14 rounded-full bg-secondary text-white flex items-center justify-center'><CheckIcon size={28} /></span>
                        <h3 className='text-[28px]'>Message sent!</h3>
                        <p className='text-muted'>Thanks{form.fname ? `, ${form.fname}` : ''}! We will contact you within 24 hours to follow up on your request.</p>
                        <button className='btn btn-outline mt-2' onClick={close}>Close</button>
                    </div> :
                    <form className='card p-6 flex flex-col gap-4' onSubmit={submit}>
                        <div className='grid grid-cols-1 xs:grid-cols-2 gap-4'>
                            <TextInput label='First name' autoComplete='given-name' value={form.fname} handler={v => setForm({ ...form, fname: v })} />
                            <TextInput label='Last name' autoComplete='family-name' value={form.lname} handler={v => setForm({ ...form, lname: v })} />
                        </div>
                        <TextInput label='Phone number' type='tel' autoComplete='tel' value={form.phone_number} handler={v => setForm({ ...form, phone_number: v })} />
                        <TextInput label='E-mail' type='email' autoComplete='email' value={form.email} handler={v => setForm({ ...form, email: v })} />
                        <fieldset className='flex flex-col gap-2'>
                            <legend className='field-label mb-2'>What's this about?</legend>
                            <div className='flex flex-wrap gap-2'>
                                {TOPICS.map(t => (
                                    <button
                                        type='button'
                                        key={t.value}
                                        className={`toggle-pill ${form.topic === t.value ? 'active' : ''}`}
                                        aria-pressed={form.topic === t.value}
                                        onClick={() => setForm({ ...form, topic: t.value })}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                        <TextInput label='How can we help?' textarea rows={5} maxLength={1000} value={form.help} handler={v => setForm({ ...form, help: v })} />
                        <button type='submit' className='btn btn-primary w-full mt-1'>Send message</button>
                        <p className='text-xs text-muted text-center'>This is a prototype, so nothing is actually sent.</p>
                    </form>
                    }
                </div>
            </div>
        </ModalWrapper>
    )
}
