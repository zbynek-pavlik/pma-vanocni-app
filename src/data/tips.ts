export const TIPS: Record<number, { title: string; text: string }> = {
    1: { title: 'Začni v klidu', text: 'Dej si dnes 10 minut pro sebe a napiš si 3 věci, za které jsi vděčný.' },
    2: { title: 'Mini dobro', text: 'Napiš někomu krátkou zprávu, že si ho vážíš.' },
    3: { title: 'Pohyb', text: 'Krátká procházka venku – aspoň 15 minut.' },
    // ... klidně doplníš později
};

export function getTip(day: number) {
    return (
        TIPS[day] ?? {
            title: `Den ${day}`,
            text: 'Dnes si zapiš jednu hezkou věc, která se ti stala.',
        }
    );
}
