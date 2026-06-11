import { View, Text, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Setting() {
    return (
        <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
            <View style={styles.container}>
                <Text style={styles.text}>Setting</Text>
                <Text>Setting</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});