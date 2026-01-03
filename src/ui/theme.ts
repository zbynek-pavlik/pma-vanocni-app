export function colors(mode: 'light' | 'dark') {
    return mode === 'dark'
        ? {
            bg: '#0b0f14',
            card: '#121a24',
            text: '#ffffff',
            muted: '#a7b0bd',
            border: '#263241',
            accent: '#3b82f6',
            opened: '#22c55e',
        }
        : {
            bg: '#ffffff',
            card: '#f5f7fb',
            text: '#0b0f14',
            muted: '#4b5563',
            border: '#d9e0ea',
            accent: '#2563eb',
            opened: '#16a34a',
        };
}
