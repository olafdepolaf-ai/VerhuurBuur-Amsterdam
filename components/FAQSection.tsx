import React, { useState } from 'react';
import { language, t } from '../language';

interface FaqItem {
    q: string;
    a: string;
    l?: string;
    lt?: string;
}

const permitRules = 'https://zoek.officielebekendmakingen.nl/gmb-2026-588941.html';
const nightLimit = 'https://www.amsterdam.nl/regels-vakantieverhuur-deel-centrum-en-de-pijp';
const bedAndBreakfast = 'https://www.amsterdam.nl/nieuwe-vergunningsperiode-bed-en-breakfast-b-b-vanaf-1-juli-2028';

const FAQ_ITEMS_NL: FaqItem[] = [
    {
        q: "Wat is tijdelijke vakantieverhuur?",
        a: "Bij vakantieverhuur verhuurt de bewoner de hele woning. De bewoner is zelf niet thuis.\nDit is anders dan een Bed & Breakfast, waarbij de bewoner wel thuis is.",
    },
    {
        q: "Waar komt deze data vandaan?",
        a: "Deze website toont openbare gegevens van de Gemeente Amsterdam, gepubliceerd op Overheid.nl. Het gaat alleen om verleende vergunningen.",
    },
    {
        q: "Wat zijn de belangrijkste voorwaarden?",
        a: "Vakantieverhuur mag alleen in de woning waar de verhuurder zelf woont. Er mogen maximaal 4 gasten tegelijk verblijven. In de meeste wijken geldt een maximum van 30 nachten per kalenderjaar. In sommige wijken zijn dat er 15. Huurwoningen van woningcorporaties zijn uitgesloten.\nVerhuurders hebben een registratienummer en een vergunning nodig en moeten elke verhuurperiode vooraf melden. Ook de regels van de vereniging van eigenaren (VvE) gelden. Een VvE kan vakantieverhuur verbieden.",
        l: "https://www.amsterdam.nl/vergunning-vakantieverhuur-voorwaarden-en-aanvragen",
        lt: "Bekijk de voorwaarden en kosten bij de gemeente",
    },
    {
        q: "Waar kunnen buurtbewoners overlast melden?",
        a: "Buurtbewoners kunnen overlast door vakantieverhuur melden bij de gemeente Amsterdam.",
        l: "https://www.amsterdam.nl/wonen-bouwen-verbouwen/illegale-vakantie-verhuur-woonfraude-of/",
        lt: "Overlast melden op amsterdam.nl",
    },
    {
        q: "Wat kost een vergunning voor vakantieverhuur en hoe lang is die geldig?",
        a: "In 2027 kost een vergunning € 78,70. Vanaf 1 januari 2027 geldt een vergunning maximaal 2 jaar. Alle vergunningen voor de periode 2027–2028 lopen af op 1 januari 2029. Een vergunning die in juli 2028 ingaat, geldt dus nog ongeveer een halfjaar.\nHet maximum van 15 of 30 nachten geldt per kalenderjaar. Een vergunning uit 2026 geldt in principe tot en met 31 maart 2027. De exacte einddatum staat op de vergunning.",
        l: permitRules,
        lt: "Lees artikel 3.9.5 van de Amsterdamse huisvestingsverordening",
    },
    {
        q: "Betekent een vergunning ook verhuur?",
        a: "Nee, een vergunning geeft alleen toestemming. Het is niet zeker of er ook echt is verhuurd. Die informatie is niet openbaar.",
    },
    {
        q: "Hoe hoog zijn de boetes?",
        a: "Voor verhuur zonder vergunning of het niet vooraf melden, kan een boete volgen. Voor particulieren is dit € 1.500,-.",
    },
    {
        q: "In welke wijken geldt een maximum van 15 nachten per jaar?",
        a: "De Helmersbuurt ligt in Oud-West. Vanaf 1 januari 2027 daalt het maximum voor vakantieverhuur in de Helmersbuurt van 30 naar 15 nachten per kalenderjaar.\nSinds 1 april 2026 geldt de grens van 15 nachten ook in de Haarlemmerbuurt, Jordaan, Grachtengordel-West, Grachtengordel-Zuid, De Weteringschans, Burgwallen-Nieuwe Zijde, Nieuwmarkt/Lastage en Oude Pijp.",
        l: nightLimit,
        lt: "Bekijk de lijst met wijken bij de gemeente",
    },
    {
        q: "Wanneer is de aanmelding voor een B&B-vergunning voor 2028?",
        a: "Wie vanaf 1 juli 2028 een B&B wil beginnen of voortzetten, moet zich tussen 31 december 2026 en 31 januari 2027 aanmelden bij de gemeente. Daarna laat de gemeente weten wie een vergunning kan aanvragen.\nDe huidige vergunningen vervallen op 30 juni 2028. De nieuwe periode duurt 8 jaar.\nDeze kaart toont alleen vergunningen voor vakantieverhuur. B&B’s staan er niet op.",
        l: bedAndBreakfast,
        lt: "Aanmelding voor een B&B-vergunning bij de gemeente",
    },
];

const FAQ_ITEMS_EN: FaqItem[] = [
    { q: 'What is short-term holiday rental?', a: 'The resident rents out the entire home while away. This differs from a bed and breakfast, where the resident remains at home.' },
    { q: 'Where does the data come from?', a: 'This site shows public data from the City of Amsterdam, published on Overheid.nl. It includes granted permits only.' },
    { q: 'What are the main requirements?', a: 'Residents may only rent out their main home to a maximum of four guests at a time. Most neighbourhoods have a limit of 30 nights per calendar year. Some have a limit of 15 nights. Homes rented from housing associations are excluded.\nHosts need a registration number and a permit and must notify the city before each rental period. Homeowners’ association (VvE) rules also apply. A VvE can prohibit holiday rentals.', l: 'https://www.amsterdam.nl/english/en/apply-holiday-rental-permit', lt: 'Read the rules on amsterdam.nl' },
    { q: 'Where can residents report a nuisance?', a: 'Residents can report a nuisance caused by holiday rentals to the City of Amsterdam.', l: FAQ_ITEMS_NL[3].l, lt: 'Report nuisance on amsterdam.nl (Dutch)' },
    {
        q: 'How much does a holiday rental permit cost and how long is it valid?',
        a: 'In 2027 a permit costs €78.70. From 1 January 2027, permits are valid for up to 2 years. All permits for the 2027–2028 period expire on 1 January 2029. A permit starting in July 2028 therefore lasts about six months.\nThe limit of 15 or 30 nights applies each calendar year. A permit from 2026 is normally valid through 31 March 2027. The permit states the exact expiry date.',
        l: permitRules,
        lt: 'Read Article 3.9.5 of the Amsterdam Housing Ordinance (Dutch)',
    },
    { q: 'Does a permit mean the home was rented out?', a: 'No. A permit grants permission, but does not show whether a rental actually took place. That information is not public.' },
    { q: 'What are the fines?', a: 'Renting without a permit or failing to give advance notice can lead to a fine. For individuals, the fine is €1,500.', l: 'https://www.amsterdam.nl/english/en/fines-breaking-housing-rules', lt: 'See the fines on amsterdam.nl' },
    {
        q: 'Which neighbourhoods have a limit of 15 nights a year?',
        a: 'From 1 January 2027, the limit in Helmersbuurt, part of Oud-West, drops from 30 to 15 nights per calendar year.\nThe 15-night limit has applied since 1 April 2026 in Haarlemmerbuurt, Jordaan, Grachtengordel-West, Grachtengordel-Zuid, De Weteringschans, Burgwallen-Nieuwe Zijde, Nieuwmarkt/Lastage and Oude Pijp.',
        l: nightLimit,
        lt: 'See the city’s list of neighbourhoods (Dutch)',
    },
    {
        q: 'When is registration for a 2028 B&B permit?',
        a: 'Anyone planning to start or continue running a B&B from 1 July 2028 must register with the city between 31 December 2026 and 31 January 2027. The city then informs those who registered whether they can apply for a permit.\nCurrent permits expire on 30 June 2028. The new permit period lasts 8 years.\nThis map only shows holiday rental permits. It does not show B&Bs.',
        l: bedAndBreakfast,
        lt: 'B&B permit registration with the city (Dutch)',
    },
];

const FAQItem: React.FC<FaqItem> = ({ q, a, l, lt }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b last:border-0">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full py-3 px-4 text-left flex justify-between items-center hover:bg-slate-50">
                <span className="font-semibold text-sm">{q}</span>
                <span className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all ${isOpen ? 'max-h-[800px]' : 'max-h-0'}`}>
                <div className="p-4 pt-0 text-sm text-slate-600 space-y-2">
                    {a.split('\n').map((p, i) => <p key={i}>{p}</p>)}
                    {l && (
                        <a href={l} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-red-600 hover:underline">
                            {lt || t('Lees meer', 'Read more')}
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

function Changes2027({ changesRef }: { changesRef: React.Ref<HTMLDetailsElement> }) {
    const changes = [
        {
            href: permitRules,
            title: t('Vergunning voor maximaal 2 jaar', 'Permits last up to 2 years'),
            text: t('Nieuwe vergunningen voor vakantieverhuur in 2027 en 2028 lopen af op 1 januari 2029. Een vergunning uit 2026 geldt in principe tot en met 31 maart 2027.',
                'New holiday rental permits for 2027 and 2028 expire on 1 January 2029. A 2026 permit is normally valid through 31 March 2027.'),
        },
        {
            href: nightLimit,
            title: t('15 nachten in de Helmersbuurt', '15 nights in Helmersbuurt'),
            text: t('De Helmersbuurt is onderdeel van Oud-West. Vanaf 1 januari 2027 geldt er voor vakantieverhuur een maximum van 15 nachten per kalenderjaar in plaats van 30. In acht andere wijken gold deze grens al.',
                'Helmersbuurt is part of Oud-West. From 1 January 2027, the annual holiday rental limit in Helmersbuurt drops from 30 nights to 15. Eight other neighbourhoods already had this limit.'),
        },
        {
            href: bedAndBreakfast,
            title: t('Aanmelding voor een B&B in 2028', 'Registration for a B&B in 2028'),
            text: t('Voor wie vanaf 1 juli 2028 een B&B wil beginnen of voortzetten, loopt de aanmelding van 31 december 2026 tot en met 31 januari 2027. De nieuwe vergunningperiode duurt 8 jaar. Deze kaart toont geen B&B’s.',
                'Registration to start or continue running a B&B from 1 July 2028 runs from 31 December 2026 through 31 January 2027. The new permit period lasts 8 years. This map does not show B&Bs.'),
        },
    ];
    return (
        <details ref={changesRef} id="changes-2027" className="group scroll-mt-16 border-b">
            <summary className="flex cursor-pointer items-center justify-between gap-2 px-4 py-3 text-sm font-semibold hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
                {t('Wat is er veranderd in 2027?', 'What changed in 2027?')}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="size-4 shrink-0 group-open:rotate-180">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </summary>
            <ul className="space-y-3 px-4 pb-4 text-sm leading-5 text-slate-700">
                {changes.map(({ href, title, text }) => (
                    <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer" hrefLang="nl"
                            className="font-semibold text-red-800 underline underline-offset-2">{title}</a>
                        <p className="mt-1">{text}</p>
                    </li>
                ))}
            </ul>
        </details>
    );
}

const FAQSection = ({ changesRef }: { changesRef: React.Ref<HTMLDetailsElement> }) => (
    <div className="w-full max-w-2xl mx-auto mt-8 bg-white rounded-xl border text-left">
        <Changes2027 changesRef={changesRef} />
        {(language === 'en' ? FAQ_ITEMS_EN : FAQ_ITEMS_NL).map((item, i) => <FAQItem key={i} {...item} />)}
    </div>
);

export default FAQSection;
