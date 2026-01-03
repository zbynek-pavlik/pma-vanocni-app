import { create } from 'zustand';
import { loadJson, saveJson } from '../storage/persist';

type ThemeMode = 'light' | 'dark';

type State = {
    hydrated: boolean;

    openedDays: number[];
    notesByDay: Record<number, string>;

    userName: string;
    theme: ThemeMode;
    soundOn: boolean;

    hydrate: () => Promise<void>;
    openDay: (day: number) => Promise<void>;
    setNote: (day: number, note: string) => Promise<void>;

    setUserName: (name: string) => Promise<void>;
    setTheme: (theme: ThemeMode) => Promise<void>;
    setSoundOn: (on: boolean) => Promise<void>;
};

const KEY = 'advent.v1';

type Persisted = Pick<
    State,
    'openedDays' | 'notesByDay' | 'userName' | 'theme' | 'soundOn'
>;

const defaults: Persisted = {
    openedDays: [],
    notesByDay: {},
    userName: '',
    theme: 'light',
    soundOn: true,
};

export const useAdventStore = create<State>((set, get) => ({
    hydrated: false,

    ...defaults,

    hydrate: async () => {
        const saved = await loadJson<Persisted>(KEY, defaults);
        set({ ...saved, hydrated: true });
    },

    openDay: async (day) => {
        const current = get().openedDays;
        const next = current.includes(day) ? current : [...current, day].sort((a, b) => a - b);
        set({ openedDays: next });
        await saveJson(KEY, { ...pickPersisted(get()), openedDays: next });
    },

    setNote: async (day, note) => {
        const next = { ...get().notesByDay, [day]: note };
        set({ notesByDay: next });
        await saveJson(KEY, { ...pickPersisted(get()), notesByDay: next });
    },

    setUserName: async (name) => {
        set({ userName: name });
        await saveJson(KEY, { ...pickPersisted(get()), userName: name });
    },

    setTheme: async (theme) => {
        set({ theme });
        await saveJson(KEY, { ...pickPersisted(get()), theme });
    },

    setSoundOn: async (on) => {
        set({ soundOn: on });
        await saveJson(KEY, { ...pickPersisted(get()), soundOn: on });
    },
}));

function pickPersisted(s: State): Persisted {
    return {
        openedDays: s.openedDays,
        notesByDay: s.notesByDay,
        userName: s.userName,
        theme: s.theme,
        soundOn: s.soundOn,
    };
}
