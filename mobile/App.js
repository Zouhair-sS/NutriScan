import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Nutri<Text style={styles.accent}>Scan</Text>
      </Text>
      <Text style={styles.subtitle}>Repository ready for Phase 1</Text>
      <StatusBar style="dark" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF9',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: '#111827',
    letterSpacing: -0.5,
  },
  accent: {
    color: '#0D7A5F',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: '#4B5563',
  },
});
