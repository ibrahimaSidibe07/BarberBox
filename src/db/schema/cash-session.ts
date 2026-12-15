import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";
import { staffTable } from "./staff";

export const cashSessionTable = sqliteTable("cash_session", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  staffId: text('staffId').notNull().references(() => staffTable.id),
  openedAt: int('openedAt', { mode: 'timestamp_ms' }).notNull(),
  openingCash: int('openingCash').notNull(),
  closedAt: int('closedAt', { mode: 'timestamp_ms' }),
  countedCash: int('countedCash'),
  expectedCash: int('expectedCash'),
  ...timestamps,
})
