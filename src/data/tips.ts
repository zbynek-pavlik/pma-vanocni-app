export const TIPS: Record<number, { title: string; text: string }> = {
    1: {
        title: 'Začni v klidu',
        text: 'Dej si dnes 10 minut pro sebe a napiš si 3 věci, za které jsi vděčný.',
    },
    2: {
        title: 'Mini dobro',
        text: 'Napiš někomu krátkou zprávu, že si ho vážíš.',
    },
    3: {
        title: 'Trocha pohybu',
        text: 'Jdi dnes na krátkou procházku, ideálně venku na čerstvém vzduchu.',
    },
    4: {
        title: 'Úklid hlavy',
        text: 'Zapiš si, co tě teď nejvíc zaměstnává, a jednu věc, kterou můžeš pustit.',
    },
    5: {
        title: 'Hudební den',
        text: 'Pusť si oblíbenou vánoční písničku a opravdu ji vnímej.',
    },
    6: {
        title: 'Malá radost',
        text: 'Dopřej si dnes něco malého – dobrý čaj, kávu nebo sladkost.',
    },
    7: {
        title: 'Pořádek',
        text: 'Ukliď si jeden malý prostor – třeba pracovní stůl nebo batoh.',
    },
    8: {
        title: 'Zastavení',
        text: 'Zastav se na chvíli a zhluboka se třikrát nadechni.',
    },
    9: {
        title: 'Plánování',
        text: 'Napiš si 3 věci, které bys chtěl ještě stihnout do Vánoc.',
    },
    10: {
        title: 'Vděčnost',
        text: 'Vzpomínej dnes na někoho, kdo ti letos pomohl.',
    },
    11: {
        title: 'Offline chvíle',
        text: 'Buď alespoň 30 minut bez telefonu nebo sociálních sítí.',
    },
    12: {
        title: 'Rodina',
        text: 'Zavolej nebo napiš někomu z rodiny, s kým jsi dlouho nemluvil.',
    },
    13: {
        title: 'Sebereflexe',
        text: 'Co se ti letos povedlo? Napiš si alespoň jednu věc.',
    },
    14: {
        title: 'Laskavost',
        text: 'Buď dnes na někoho extra milý – i maličkosti se počítají.',
    },
    15: {
        title: 'Pohodový večer',
        text: 'Udělej si dnes večer chvíli klidu bez stresu a povinností.',
    },
    16: {
        title: 'Vzpomínka',
        text: 'Vzpomínej na hezký vánoční zážitek z minulých let.',
    },
    17: {
        title: 'Malý cíl',
        text: 'Stanov si dnes jeden malý, splnitelný cíl a dokonči ho.',
    },
    18: {
        title: 'Poděkování',
        text: 'Poděkuj dnes někomu osobně nebo zprávou.',
    },
    19: {
        title: 'Zpomalení',
        text: 'Zkus dnes vše dělat o trochu pomaleji a vědomě.',
    },
    20: {
        title: 'Radost druhým',
        text: 'Udělej něco, co někomu jinému udělá radost.',
    },
    21: {
        title: 'Bilancování',
        text: 'Co tě letos nejvíc posunulo dopředu?',
    },
    22: {
        title: 'Offline chvíle',
        text: 'Buď alespoň 30 minut bez telefonu nebo sociálních sítí.',
    },
    23: {
        title: 'Těšení',
        text: 'Napiš si, na co se zítřek nejvíc těšíš.',
    },
    24: {
        title: 'Štědrý den 🎄',
        text: 'Užij si dnešní den. Zapiš si jednu věc, kterou si chceš pamatovat.',
    },
};

export function getTip(day: number) {
    return (
        TIPS[day] ?? {
            title: `Den ${day}`,
            text: 'Dnes si zapiš jednu hezkou věc, která se ti stala.',
        }
    );
}
