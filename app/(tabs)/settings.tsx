import { View, Text, TextInput, Switch, Pressable } from 'react-native';
import { useAdventStore } from '@/src/store/adventStore';
import { colors } from '@/src/ui/theme';

export default function SettingsPage() {
    const userName = useAdventStore(s => s.userName);
    const theme = useAdventStore(s => s.theme);
    const soundOn = useAdventStore(s => s.soundOn);

    const setUserName = useAdventStore(s => s.setUserName);
    const setTheme = useAdventStore(s => s.setTheme);
    const setSoundOn = useAdventStore(s => s.setSoundOn);

    const c = colors(theme);

    return (
        <View style={{ flex: 1, padding: 16, backgroundColor: c.bg, gap: 14 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: c.text }}>Nastavení</Text>

            <View style={{ gap: 6 }}>
                <Text style={{ fontWeight: '700', color: c.text }}>Jméno</Text>
                <TextInput
                    value={userName}
                    onChangeText={(t) => setUserName(t)}
                    placeholder="Např. Zbyněk"
                    placeholderTextColor={c.muted}
                    style={{
                        borderWidth: 1,
                        borderColor: c.border,
                        borderRadius: 14,
                        padding: 12,
                        backgroundColor: c.card,
                        color: c.text,
                    }}
                />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: c.text, fontWeight: '700' }}>Zvuk (jen přepínač)</Text>
                <Switch value={soundOn} onValueChange={(v) => setSoundOn(v)} />
            </View>

            <View style={{ gap: 8 }}>
                <Text style={{ color: c.text, fontWeight: '700' }}>Motiv</Text>
                <View style={{ flexDirection: 'row', gap: 10 }}>
                    <Pressable
                        onPress={() => setTheme('light')}
                        style={{
                            flex: 1,
                            padding: 12,
                            borderRadius: 14,
                            borderWidth: 1,
                            borderColor: theme === 'light' ? c.accent : c.border,
                            backgroundColor: c.card,
                            alignItems: 'center',
                        }}
                    >
                        <Text style={{ color: c.text, fontWeight: '800' }}>Světlý</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => setTheme('dark')}
                        style={{
                            flex: 1,
                            padding: 12,
                            borderRadius: 14,
                            borderWidth: 1,
                            borderColor: theme === 'dark' ? c.accent : c.border,
                            backgroundColor: c.card,
                            alignItems: 'center',
                        }}
                    >
                        <Text style={{ color: c.text, fontWeight: '800' }}>Tmavý</Text>
                    </Pressable>
                </View>
            </View>

            <Text style={{ color: c.muted, fontSize: 12 }}>
                Tohle je ekvivalent Android DataStore: hodnoty se ukládají do AsyncStorage a po restartu zůstanou.
            </Text>
        </View>
    );
}
