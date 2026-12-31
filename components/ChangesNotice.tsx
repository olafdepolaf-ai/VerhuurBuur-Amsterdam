import React, { useEffect, useState } from 'react';
import { t } from '../language';

// Midnight in Amsterdam on 1 May (CEST), regardless of the visitor's time zone.
const expires = Date.parse('2027-05-01T00:00:00+02:00');

export default function ChangesNotice({ onRead }: { onRead: () => void }) {
    const [visible, setVisible] = useState(() => Date.now() < expires);

    useEffect(() => {
        if (!visible) return;
        let timer: number;
        const check = () => {
            window.clearTimeout(timer);
            const remaining = expires - Date.now();
            if (remaining <= 0) setVisible(false);
            // Long delays can overflow the browser's 32-bit timer.
            else timer = window.setTimeout(check, Math.min(remaining, 86_400_000));
        };
        check();
        document.addEventListener('visibilitychange', check);
        window.addEventListener('pageshow', check);
        return () => {
            window.clearTimeout(timer);
            document.removeEventListener('visibilitychange', check);
            window.removeEventListener('pageshow', check);
        };
    }, [visible]);

    if (!visible) return null;
    return (
        <button type="button" onClick={onRead} aria-controls="changes-2027"
            className="mt-4 flex w-full items-center gap-2.5 rounded-lg border border-slate-200 bg-white/60 px-3 py-3 text-left text-sm font-medium text-slate-800 hover:border-slate-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-4 shrink-0 text-red-700">
                <circle cx="10" cy="10" r="8" />
                <path d="M10 9v5M10 6v.2" />
            </svg>
            {t('Lees de veranderingen voor 2027', 'See what’s changed in 2027')}
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="ml-auto size-4 shrink-0">
                <path d="M10 3v14m-6-6 6 6 6-6" />
            </svg>
        </button>
    );
}
