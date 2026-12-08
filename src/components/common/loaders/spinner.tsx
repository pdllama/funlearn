import './spinner.css'

export default function LoadingSpinner({ label = "Loading" }: { label?: string }) {
    return (
        <div className='flex flex-col justify-center items-center gap-4 py-16 fade-in' role='status'>
            <div className='spinner' />
            <p className='text-muted'>{label}…</p>
        </div>
    )
}
