import { usePage } from '@inertiajs/react';

type Honeypot = {
    enabled: boolean;
    nameFieldName: string;
    validFromFieldName: string;
    encryptedValidFrom: string;
};

/**
 * The honeypot package's two fields, for forms that guests submit. People never see or fill the
 * first one; bots that fill every field, or submit faster than a person could, are turned away.
 */
export default function HoneypotFields() {
    const honeypot = usePage().props.honeypot as Honeypot | undefined;

    if (!honeypot?.enabled) {
        return null;
    }

    return (
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <input type="text" name={honeypot.nameFieldName} defaultValue="" tabIndex={-1} autoComplete="off" />
            <input type="hidden" name={honeypot.validFromFieldName} defaultValue={honeypot.encryptedValidFrom} />
        </div>
    );
}
