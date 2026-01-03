import { View, Text, Pressable, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { useAdventStore } from '../../src/store/adventStore';
import { colors } from '../../src/ui/theme';

export default function CalendarPage() {
  const router = useRouter();
  const openedDays = useAdventStore(s => s.openedDays);
  const theme = useAdventStore(s => s.theme);
  const hydrated = useAdventStore(s => s.hydrated);

  const c = colors(theme);
  const days = useMemo(() => Array.from({ length: 24 }, (_, i) => i + 1), []);

  if (!hydrated) {
    return <View style={{ flex: 1, padding: 16, backgroundColor: c.bg }}><Text style={{ color: c.text }}>Načítám…</Text></View>;
  }

  return (
      <View style={{ flex: 1, padding: 16, backgroundColor: c.bg }}>
        <Text style={{ fontSize: 18, fontWeight: '700', color: c.text, marginBottom: 12 }}>
          Adventní kalendář (1–24)
        </Text>

        <FlatList
            data={days}
            numColumns={4}
            keyExtractor={(d) => String(d)}
            columnWrapperStyle={{ gap: 10 }}
            contentContainerStyle={{ gap: 10 }}
            renderItem={({ item: day }) => {
              const opened = openedDays.includes(day);
              return (
                  <Pressable
                      onPress={() => router.push(`/day/${day}`)}
                      style={{
                        flex: 1,
                        minHeight: 70,
                        borderRadius: 14,
                        borderWidth: 1,
                        borderColor: c.border,
                        backgroundColor: c.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                  >
                    <Text style={{ fontSize: 18, fontWeight: '800', color: c.text }}>{day}</Text>
                    <Text style={{ marginTop: 4, fontSize: 12, color: opened ? c.opened : c.muted }}>
                      {opened ? 'Otevřeno' : 'Zavřeno'}
                    </Text>
                  </Pressable>
              );
            }}
        />
      </View>
  );
}
