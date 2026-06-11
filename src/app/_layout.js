//create expo router layput
import { Tabs } from 'expo-router'

export default function Layout({ children }) {
    return (
        <Tabs options={{
            headerShown: false,

            tabBarStyle: {
                backgroundColor: '#fff',
                borderTopWidth: 0,
                elevation: 0,
            },
        }}>
            <Tabs.Screen name="index" options={{ title: 'Home' }} />
            <Tabs.Screen name="about" options={{ title: 'About' }} />
            <Tabs.Screen name="setting" options={{ title: 'Setting' }} />
        </Tabs>
    )
}