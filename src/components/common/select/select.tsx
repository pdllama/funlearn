import { ChevronDownIcon } from "../icons";

export default function Select({
    id,
    options,
    value,
    onChange,
}: {
    id?: string;
    options: { label: string; value: string }[];
    value: string;
    onChange: (v: string) => void;
}) {
    return (
        <div className="relative">
            <select
                id={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="field appearance-none pr-10 cursor-pointer"
            >
                {options.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                ))}
            </select>
            <ChevronDownIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted" />
        </div>
    );
}
