import { int } from "drizzle-orm/sqlite-core";

// Colonnes de dates communes à toutes les tables
export const timestamps = {
  createdAt: int('createdAt', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()),
  updatedAt: int('updatedAt', { mode: 'timestamp_ms' }).notNull().$defaultFn(() => new Date()).$onUpdateFn(() => new Date()),
  deletedAt: int('deletedAt', { mode: 'timestamp_ms' }),
};
