import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";

export const productTable = sqliteTable("product", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  name: text('name').notNull(),
  sku: text('sku'),
  salePrice: int('salePrice').notNull(),
  costPrice: int('costPrice').notNull(),
  quantity: int('quantity').notNull(),
  alertThreshold: int('alertThreshold').notNull(),
  isForSale: int('isForSale', { mode: 'boolean' }).notNull().default(true),
  ...timestamps,
})
