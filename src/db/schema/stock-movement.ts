import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";
import { productTable } from "./product";
import { saleTable } from "./sale";

export const stockMovementTable = sqliteTable("stock_movement", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  productId: text('productId').notNull().references(() => productTable.id),
  type: text('type', { enum: ['entrée', 'vente', 'usage', 'correction'] }).notNull(),
  quantity: int('quantity').notNull(),
  saleId: text('saleId').references(() => saleTable.id),
  note: text('note'),
  ...timestamps,
})
