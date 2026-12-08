import { useEffect, useRef, type ReactNode } from "react";
import { XIcon } from "../icons";

/**
 * Native <dialog> wrapper.
 * variant "drawer" slides in from the right; "center" pops up in the middle.
 */
export default function ModalWrapper({
    children,
    open,
    handleClose,
    variant = "center",
    label,
}: {
    children: ReactNode;
    open: boolean;
    handleClose: () => void;
    variant?: "drawer" | "center";
    label: string;
}) {
    const dialog_ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialog_ref.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            document.body.style.overflow = "hidden";
        } else if (!open && dialog.open) {
            dialog.close();
        }
        if (!open) document.body.style.overflow = "";
    }, [open]);

    return (
        <dialog
            ref={dialog_ref}
            aria-label={label}
            className={variant === "drawer" ? "drawer" : "center-modal"}
            onClick={(e) => e.target === dialog_ref.current && handleClose()}
            onClose={handleClose}
        >
            <div className="relative h-full">
                <button
                    onClick={handleClose}
                    aria-label="Close"
                    className="focus-ring absolute top-4 right-4 z-10 size-10 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center text-ink"
                >
                    <XIcon />
                </button>
                {children}
            </div>
        </dialog>
    );
}
