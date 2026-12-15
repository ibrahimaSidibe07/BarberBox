import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";

export const serviceTable = sqliteTable("service", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  name: text('name').notNull(),
  price: int('price').notNull(),
  durationMin: int('durationMin').notNull(),
  category: text('category'),
  isActive: int('isActive', { mode: 'boolean' }).notNull().default(true),
  ...timestamps,
})
