import { useLocalSearchParams } from 'expo-router';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useEffect, useMemo, useState } from 'react';
import { useAdventStore } from '@/src/store/adventStore';
import { getTip } from '@/src/data/tips';
import { colors } from '@/src/ui/theme';

export default function DayDetail() {
    const { day } = useLocalSearchParams<{ day: string }>();
    const dayNum = Number(day);

    const openDay = useAdventStore(s => s.openDay);
    const setNote = useAdventStore(s => s.setNote);
    const notesByDay = useAdventStore(s => s.notesByDay);
    const openedDays = useAdventStore(s => s.openedDays);
    const theme = useAdventStore(s => s.theme);

    const c = colors(theme);

    const tip = useMemo(() => getTip(dayNum), [dayNum]);
    const opened = openedDays.includes(dayNum);

    const [note, setNoteLocal] = useState(notesByDay[dayNum] ?? '');

    useEffect(() => {
        // při vstupu do detailu den "otevřeme"
        if (Number.isFinite(dayNum) && dayNum >= 1 && dayNum <= 24) {
            openDay(dayNum);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dayNum]);

    useEffect(() => {
        setNoteLocal(notesByDay[dayNum] ?? '');
    }, [dayNum, notesByDay]);

    const onSave = async () => {
        await setNote(dayNum, note);
    };

    return (
        <View style={{ flex: 1, padding: 16, backgroundColor: c.bg, gap: 12 }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: c.text }}>
                Den {dayNum} {opened ? '🎁' : ''}
            </Text>

            <View style={{ padding: 14, borderRadius: 14, backgroundColor: c.card, borderWidth: 1, borderColor: c.border }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: c.text }}>{tip.title}</Text>
                <Text style={{ marginTop: 8, color: c.muted, lineHeight: 20 }}>{tip.text}</Text>
            </View>

            <Text style={{ fontWeight: '700', color: c.text }}>Moje poznámka</Text>
            <TextInput
                value={note}
                onChangeText={setNoteLocal}
                placeholder="Napiš si sem poznámku k dnešnímu dni…"
                placeholderTextColor={c.muted}
                multiline
                style={{
                    minHeight: 120,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: c.border,
                    padding: 12,
                    color: c.text,
                    backgroundColor: c.card,
                    textAlignVertical: 'top',
                }}
            />

            <Pressable
                onPress={onSave}
                style={{
                    backgroundColor: c.accent,
                    paddingVertical: 12,
                    borderRadius: 14,
                    alignItems: 'center',
                }}
            >
                <Text style={{ color: '#fff', fontWeight: '800' }}>Uložit poznámku</Text>
            </Pressable>

            <Text style={{ color: c.muted, fontSize: 12 }}>
                Poznámky i stav otevřených dní se ukládají perzistentně (AsyncStorage).
            </Text>
        </View>
    );
}
