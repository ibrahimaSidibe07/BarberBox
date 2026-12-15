import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";
import { clientTable } from "./client";
import { staffTable } from "./staff";

export const saleTable = sqliteTable("sale", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  number: int('number').notNull(),
  clientId: text('clientId').references(() => clientTable.id),
  staffId: text('staffId').notNull().references(() => staffTable.id),
  subtotal: int('subtotal').notNull(),
  discount: int('discount').notNull(),
  total: int('total').notNull(),
  status: text('status').notNull(),
  paidAt: int('paidAt', { mode: 'timestamp_ms' }).notNull(),
  ...timestamps,
})
