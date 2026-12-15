import { defineRelations } from "drizzle-orm";
import { cashSessionTable } from "./schema/cash-session";
import { clientTable } from "./schema/client";
import { paymentTable } from "./schema/payment";
import { productTable } from "./schema/product";
import { saleTable } from "./schema/sale";
import { saleItemTable } from "./schema/sale-item";
import { serviceTable } from "./schema/service";
import { staffTable } from "./schema/staff";
import { stockMovementTable } from "./schema/stock-movement";

// Les noms utilisés ici sont ceux de db.query : db.query.sale, db.query.saleItem...
const tables = {
  staff: staffTable,
  client: clientTable,
  service: serviceTable,
  product: productTable,
  stockMovement: stockMovementTable,
  sale: saleTable,
  saleItem: saleItemTable,
  payment: paymentTable,
  cashSession: cashSessionTable,
};

// optional: false = le lien est obligatoire (colonne notNull)
export const relations = defineRelations(tables, (r) => ({
  staff: {
    sales: r.many.sale(),
    saleItems: r.many.saleItem(),
    cashSessions: r.many.cashSession(),
  },
  client: {
    sales: r.many.sale(),
  },
  service: {
    saleItems: r.many.saleItem(),
  },
  product: {
    saleItems: r.many.saleItem(),
    stockMovements: r.many.stockMovement(),
  },
  stockMovement: {
    product: r.one.product({ from: r.stockMovement.productId, to: r.product.id, optional: false }),
    sale: r.one.sale({ from: r.stockMovement.saleId, to: r.sale.id }),
  },
  sale: {
    client: r.one.client({ from: r.sale.clientId, to: r.client.id }),
    staff: r.one.staff({ from: r.sale.staffId, to: r.staff.id, optional: false }),
    items: r.many.saleItem(),
    payments: r.many.payment(),
    stockMovements: r.many.stockMovement(),
  },
  saleItem: {
    sale: r.one.sale({ from: r.saleItem.saleId, to: r.sale.id, optional: false }),
    service: r.one.service({ from: r.saleItem.serviceId, to: r.service.id }),
    product: r.one.product({ from: r.saleItem.productId, to: r.product.id }),
    staff: r.one.staff({ from: r.saleItem.staffId, to: r.staff.id, optional: false }),
  },
  payment: {
    sale: r.one.sale({ from: r.payment.saleId, to: r.sale.id, optional: false }),
  },
  cashSession: {
    staff: r.one.staff({ from: r.cashSession.staffId, to: r.staff.id, optional: false }),
  },
}));
