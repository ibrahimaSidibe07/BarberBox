import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { timestamps } from "../timestamps";
import { saleTable } from "./sale";
import { serviceTable } from "./service";
import { productTable } from "./product";
import { staffTable } from "./staff";

export const saleItemTable = sqliteTable("sale_item", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  saleId: text('saleId').notNull().references(() => saleTable.id),
  kind: text('kind').notNull(),
  serviceId: text('serviceId').references(() => serviceTable.id),
  productId: text('productId').references(() => productTable.id),
  staffId: text('staffId').notNull().references(() => staffTable.id),
  unitPrice: int('unitPrice').notNull(),
  quantity: int('quantity').notNull(),
  lineTotal: int('lineTotal').notNull(),
  ...timestamps,
})
