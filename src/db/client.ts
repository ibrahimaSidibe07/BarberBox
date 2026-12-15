import * as SQLite from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { relations } from './relations';

const expo = SQLite.openDatabaseSync('db.db');
export const db = drizzle(expo, { relations });

// SQLite n'applique pas les clés étrangères par défaut.
// À appeler APRÈS les migrations : elles peuvent recréer des tables, ce que les clés étrangères bloqueraient.
export function enableForeignKeys() {
  expo.execSync('PRAGMA foreign_keys = ON;');
}
