import { useId } from "react";

export default function TextInput({
    label,
    value,
    handler,
    textarea = false,
    rows = 4,
    type = "text",
    placeholder,
    maxLength,
    className = "",
    hint,
    autoComplete,
    error,
    inputMode,
}: {
    label: string;
    value: string;
    handler: (v: string) => void;
    textarea?: boolean;
    rows?: number;
    type?: string;
    placeholder?: string;
    maxLength?: number;
    className?: string;
    hint?: string;
    autoComplete?: string;
    error?: string;
    inputMode?: "text" | "numeric" | "tel" | "email";
}) {
    const id = useId();

    return (
        <div className={`flex flex-col gap-1.5 w-full ${className}`}>
            <div className="flex items-baseline justify-between gap-2">
                <label htmlFor={id} className="field-label">{label}</label>
                {maxLength && textarea && (
                    <span className="text-xs text-muted">{value.length}/{maxLength}</span>
                )}
            </div>
            {hint && <p className="text-sm text-muted -mt-1">{hint}</p>}
            {textarea ? (
                <textarea
                    id={id}
                    className="field resize-none"
                    rows={rows}
                    value={value}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    onChange={(e) => handler(e.target.value)}
                />
            ) : (
                <input
                    id={id}
                    className="field"
                    type={type}
                    value={value}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    autoComplete={autoComplete}
                    inputMode={inputMode}
                    aria-invalid={!!error}
                    style={error ? { borderColor: "#c2410c" } : undefined}
                    onChange={(e) => handler(e.target.value)}
                />
            )}
            {error && <p className="text-sm text-orange-700">{error}</p>}
        </div>
    );
}
