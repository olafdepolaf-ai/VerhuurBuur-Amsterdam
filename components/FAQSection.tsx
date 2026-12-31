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
        a: "De woning moet uw hoofdverblijf zijn. U mag aan maximaal 4 personen tegelijk verhuren. In de meeste wijken mag dat maximaal 30 nachten per kalenderjaar. In sommige wijken geldt een maximum van 15 nachten. U mag een huurwoning van een woningcorporatie niet aan toeristen verhuren. Daarnaast zijn een registratienummer, een vergunning en het vooraf melden van elke verhuurperiode verplicht.\n\nNaast de regels van de gemeente gelden ook de regels van uw Vereniging van Eigenaren (VvE). Als de VvE verhuur verbiedt, mag het niet.",
        l: "https://www.amsterdam.nl/vergunning-vakantieverhuur-voorwaarden-en-aanvragen",
        lt: "Bekijk de voorwaarden en kosten bij de gemeente",
    },
    {
        q: "Hoe meld ik overlast?",
        a: "Ervaart u overlast van vakantieverhuur in uw buurt? Meld dit bij de gemeente Amsterdam.",
        l: "https://www.amsterdam.nl/wonen-bouwen-verbouwen/illegale-vakantie-verhuur-woonfraude-of/",
        lt: "Overlast melden op amsterdam.nl",
    },
    {
        q: "Wat kost een vergunning voor vakantieverhuur en hoe lang is die geldig?",
        a: "In 2027 kost een vergunning € 78,70. Vanaf 1 januari 2027 geldt een vergunning maximaal 2 jaar. Alle vergunningen voor de periode 2027–2028 lopen af op 1 januari 2029. Ook als u in juli 2028 begint, kunt u dus maar tot en met 31 december 2028 verhuren.\nHet maximum van 15 of 30 nachten geldt per kalenderjaar. Een vergunning uit 2026 geldt in principe tot en met 31 maart 2027. Controleer de einddatum op uw vergunning.",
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
        q: "In welke wijken mag ik maximaal 15 nachten per jaar verhuren?",
        a: "Vanaf 1 januari 2027 mag u in de Helmersbuurt maximaal 15 nachten per kalenderjaar verhuren. Dat waren er 30.\nSinds 1 april 2026 geldt de grens van 15 nachten ook in de Haarlemmerbuurt, Jordaan, Grachtengordel-West, Grachtengordel-Zuid, De Weteringschans, Burgwallen-Nieuwe Zijde, Nieuwmarkt/Lastage en Oude Pijp.",
        l: nightLimit,
        lt: "Bekijk de lijst met wijken bij de gemeente",
    },
    {
        q: "Wanneer moet ik me aanmelden voor een B&B-vergunning voor 2028?",
        a: "Wilt u vanaf 1 juli 2028 een bed & breakfast beginnen of voortzetten? Meld u dan tussen 31 december 2026 en 31 januari 2027 aan bij de gemeente. Ook als u al een B&B heeft, moet u zich opnieuw aanmelden.\nDe huidige vergunningen vervallen op 30 juni 2028. De nieuwe periode duurt 8 jaar. Na uw aanmelding hoort u of u een vergunning kunt aanvragen.",
        l: bedAndBreakfast,
        lt: "Lees hoe u zich aanmeldt voor een B&B-vergunning",
    },
];

const FAQ_ITEMS_EN: FaqItem[] = [
    { q: 'What is short-term holiday rental?', a: 'The resident rents out the entire home while away. This differs from a bed and breakfast, where the resident remains at home.' },
    { q: 'Where does the data come from?', a: 'This site shows public data from the City of Amsterdam, published on Overheid.nl. It includes granted permits only.' },
    { q: 'What are the main requirements?', a: 'The home must be your main residence. You may rent it to no more than four people at a time, for up to 30 nights per calendar year in most neighbourhoods. Some have a limit of 15 nights. If you rent from a housing association, you cannot let your home to tourists. A registration number, a permit and advance notice of each rental period are also required.\n\nRules set by your homeowners’ association (VvE) also apply. If the VvE prohibits rentals, they are not allowed.', l: 'https://www.amsterdam.nl/english/en/apply-holiday-rental-permit', lt: 'Read the rules on amsterdam.nl' },
    { q: 'How can I report nuisance?', a: 'If holiday rentals in your neighbourhood cause a nuisance, you can report it to the City of Amsterdam.', l: FAQ_ITEMS_NL[3].l, lt: 'Report nuisance on amsterdam.nl (Dutch)' },
    {
        q: 'How much does a holiday rental permit cost and how long is it valid?',
        a: 'In 2027 a permit costs €78.70. From 1 January 2027, permits are valid for up to 2 years. All permits for the 2027–2028 period expire on 1 January 2029. Even if you start in July 2028, the last day you can rent out your home under that permit is 31 December 2028.\nThe limit of 15 or 30 nights applies each calendar year. A permit from 2026 is normally valid through 31 March 2027. Check the expiry date on your permit.',
        l: permitRules,
        lt: 'Read Article 3.9.5 of the Amsterdam Housing Ordinance (Dutch)',
    },
    { q: 'Does a permit mean the home was rented out?', a: 'No. A permit grants permission, but does not show whether a rental actually took place. That information is not public.' },
    { q: 'What are the fines?', a: 'Renting without a permit or failing to give advance notice can lead to a fine. For individuals, the fine is €1,500.', l: 'https://www.amsterdam.nl/english/en/fines-breaking-housing-rules', lt: 'See the fines on amsterdam.nl' },
    {
        q: 'Which neighbourhoods have a limit of 15 nights a year?',
        a: 'From 1 January 2027, the limit in Helmersbuurt drops from 30 to 15 nights per calendar year.\nThe 15-night limit has applied since 1 April 2026 in Haarlemmerbuurt, Jordaan, Grachtengordel-West, Grachtengordel-Zuid, De Weteringschans, Burgwallen-Nieuwe Zijde, Nieuwmarkt/Lastage and Oude Pijp.',
        l: nightLimit,
        lt: 'See the city’s list of neighbourhoods (Dutch)',
    },
    {
        q: 'When do I register for a B&B permit for 2028?',
        a: 'To start or continue running a bed and breakfast from 1 July 2028, register with the city between 31 December 2026 and 31 January 2027. Existing B&B owners must also register again.\nCurrent permits expire on 30 June 2028. The new permit period lasts 8 years. After you register, the city will let you know whether you can apply for a permit.',
        l: bedAndBreakfast,
        lt: 'Find out how to register for a B&B permit (Dutch)',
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
            text: t('Vanaf 1 januari 2027 mag u hier maximaal 15 nachten per kalenderjaar verhuren in plaats van 30. In acht andere wijken gold deze grens al.',
                'From 1 January 2027, the annual limit here drops from 30 nights to 15. Eight other neighbourhoods already had this limit.'),
        },
        {
            href: bedAndBreakfast,
            title: t('Aanmelding voor een B&B in 2028', 'Registration for a B&B in 2028'),
            text: t('Voor wie vanaf 1 juli 2028 een B&B wil beginnen of voortzetten, loopt de aanmelding van 31 december 2026 tot en met 31 januari 2027. De nieuwe vergunningperiode duurt 8 jaar.',
                'Registration to start or continue running a B&B from 1 July 2028 runs from 31 December 2026 through 31 January 2027. The new permit period lasts 8 years.'),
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
