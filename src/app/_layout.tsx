import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import { DarkTheme, DefaultTheme, Slot, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Text, useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import migrations from '../../drizzle/migrations';
import { db } from '@/db/client';
import "../global.css"


SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  // Drizzle 1.0 RC : le type demande encore "journal", mais drizzle-kit ne le génère plus.
  const { success, error } = useMigrations(db, migrations as unknown as Parameters<typeof useMigrations>[1]);

  useEffect(() => {
    if (success || error) {
      SplashScreen.hideAsync();
    }
  }, [success, error]);

  if (error) {
    return <Text>Erreur de migration : {error.message}</Text>;
  }

  if (!success) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <PaperProvider>
      <Slot/>
      </PaperProvider>

    </ThemeProvider>
  );
}
