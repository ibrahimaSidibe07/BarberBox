import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";
import { saleTable } from "./sale";

export const paymentTable = sqliteTable("payment", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  saleId: text('saleId').notNull().references(() => saleTable.id),
  method: text('method').notNull(),
  amount: int('amount').notNull(),
  reference: text('reference'),
  ...timestamps,
})
