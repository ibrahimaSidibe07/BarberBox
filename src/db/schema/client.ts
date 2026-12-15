import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";

export const clientTable = sqliteTable("client", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  firstName: text('firstName').notNull(),
  lastName: text('lastName'),
  phone: text('phone'),
  notes: text('notes'),
  loyaltyPoints: int('loyaltyPoints').notNull().default(0),
  ...timestamps,
})
