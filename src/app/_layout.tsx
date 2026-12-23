import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import { DarkTheme, DefaultTheme, Slot, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { Text, useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import migrations from '../../drizzle/migrations';
import { db, enableForeignKeys } from '@/db/client';
import "../global.css"
import { SafeAreaView } from 'react-native-safe-area-context';


SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  // Drizzle 1.0 RC : le type demande encore "journal", mais drizzle-kit ne le génère plus.
  const { success, error } = useMigrations(db, migrations as unknown as Parameters<typeof useMigrations>[1]);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (success) {
      enableForeignKeys();
      setReady(true);
    }
  }, [success]);

  useEffect(() => {
    if (ready || error) {
      SplashScreen.hideAsync();
    }
  }, [ready, error]);

  if (error) {
    return <Text>Erreur de migration : {error.message}</Text>;
  }

  if (!ready) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <PaperProvider>
      <SafeAreaView style={{ flex: 1}} className='mx-auto w-[95%]' >
      <Slot/>

      </SafeAreaView>
      </PaperProvider>
    </ThemeProvider>
  );
}
