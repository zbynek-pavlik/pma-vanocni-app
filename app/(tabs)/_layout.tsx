import { Tabs } from 'expo-router';

export default function TabsLayout() {
    return (
        <Tabs screenOptions={{ headerShown: true }}>
            <Tabs.Screen name="index" options={{ title: 'Kalendář' }} />
            <Tabs.Screen name="settings" options={{ title: 'Nastavení' }} />
        </Tabs>
    );
}
