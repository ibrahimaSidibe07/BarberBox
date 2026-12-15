import { int, sqliteTable, text } from "drizzle-orm/sqlite-core/index";
import { timestamps } from "../timestamps";

export const staffTable = sqliteTable("staff", {
  id: text('id').primaryKey().$defaultFn(() => require('expo-crypto').randomUUID()),
  name: text('name').notNull(),
  role: text('role').notNull(),
  pin: text('pin').notNull(),
  commissionRate: int('commisonRate'),
  ...timestamps,
})
