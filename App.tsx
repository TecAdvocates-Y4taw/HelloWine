import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const WINE_COLORS = [
  '#722F37', // deep red wine
  '#9B1B30', // burgundy
  '#4A0E2E', // dark plum
  '#C25B56', // rosé
  '#7B3F6E', // violet
];

export default function App() {
  const [colorIndex, setColorIndex] = useState(0);

  const backgroundColor = WINE_COLORS[colorIndex];

  function handlePress() {
    setColorIndex((prev) => (prev + 1) % WINE_COLORS.length);
  }

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.emoji}>🍷</Text>
      <Text style={styles.title}>Welcome to HelloWine!</Text>
      <Text style={styles.subtitle}>Sip, swirl, and enjoy.</Text>
      <TouchableOpacity style={styles.button} onPress={handlePress} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Change the Vibe</Text>
      </TouchableOpacity>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  emoji: {
    fontSize: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F5E6D3',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#EBCFB2',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  button: {
    marginTop: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 36,
  },
  buttonText: {
    color: '#F5E6D3',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
