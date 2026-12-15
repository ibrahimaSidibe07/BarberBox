PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_cash_session` (
	`id` text PRIMARY KEY,
	`staffId` text NOT NULL,
	`openedAt` integer NOT NULL,
	`openingCash` integer NOT NULL,
	`closedAt` integer,
	`countedCash` integer,
	`expectedCash` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer,
	CONSTRAINT `fk_cash_session_staffId_staff_id_fk` FOREIGN KEY (`staffId`) REFERENCES `staff`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_cash_session`(`id`, `staffId`, `openedAt`, `openingCash`, `closedAt`, `countedCash`, `expectedCash`, `createdAt`, `updatedAt`, `deletedAt`) SELECT `id`, `staffId`, `openedAt`, `openingCash`, `closedAt`, `countedCash`, `expectedCash`, `createdAt`, `updatedAt`, `deletedAt` FROM `cash_session`;--> statement-breakpoint
DROP TABLE `cash_session`;--> statement-breakpoint
ALTER TABLE `__new_cash_session` RENAME TO `cash_session`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_payment` (
	`id` text PRIMARY KEY,
	`saleId` text NOT NULL,
	`method` text NOT NULL,
	`amount` integer NOT NULL,
	`reference` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer,
	CONSTRAINT `fk_payment_saleId_sale_id_fk` FOREIGN KEY (`saleId`) REFERENCES `sale`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_payment`(`id`, `saleId`, `method`, `amount`, `reference`, `createdAt`, `updatedAt`, `deletedAt`) SELECT `id`, `saleId`, `method`, `amount`, `reference`, `createdAt`, `updatedAt`, `deletedAt` FROM `payment`;--> statement-breakpoint
DROP TABLE `payment`;--> statement-breakpoint
ALTER TABLE `__new_payment` RENAME TO `payment`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_sale_item` (
	`id` text PRIMARY KEY,
	`saleId` text NOT NULL,
	`kind` text NOT NULL,
	`serviceId` text,
	`productId` text,
	`staffId` text NOT NULL,
	`unitPrice` integer NOT NULL,
	`quantity` integer NOT NULL,
	`lineTotal` integer NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer,
	CONSTRAINT `fk_sale_item_saleId_sale_id_fk` FOREIGN KEY (`saleId`) REFERENCES `sale`(`id`),
	CONSTRAINT `fk_sale_item_serviceId_service_id_fk` FOREIGN KEY (`serviceId`) REFERENCES `service`(`id`),
	CONSTRAINT `fk_sale_item_productId_product_id_fk` FOREIGN KEY (`productId`) REFERENCES `product`(`id`),
	CONSTRAINT `fk_sale_item_staffId_staff_id_fk` FOREIGN KEY (`staffId`) REFERENCES `staff`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_sale_item`(`id`, `saleId`, `kind`, `serviceId`, `productId`, `staffId`, `unitPrice`, `quantity`, `lineTotal`, `createdAt`, `updatedAt`, `deletedAt`) SELECT `id`, `saleId`, `kind`, `serviceId`, `productId`, `staffId`, `unitPrice`, `quantity`, `lineTotal`, `createdAt`, `updatedAt`, `deletedAt` FROM `sale_item`;--> statement-breakpoint
DROP TABLE `sale_item`;--> statement-breakpoint
ALTER TABLE `__new_sale_item` RENAME TO `sale_item`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_sale` (
	`id` text PRIMARY KEY,
	`number` integer NOT NULL,
	`clientId` text,
	`staffId` text NOT NULL,
	`subtotal` integer NOT NULL,
	`discount` integer NOT NULL,
	`total` integer NOT NULL,
	`status` text NOT NULL,
	`paidAt` integer NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer,
	CONSTRAINT `fk_sale_clientId_client_id_fk` FOREIGN KEY (`clientId`) REFERENCES `client`(`id`),
	CONSTRAINT `fk_sale_staffId_staff_id_fk` FOREIGN KEY (`staffId`) REFERENCES `staff`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_sale`(`id`, `number`, `clientId`, `staffId`, `subtotal`, `discount`, `total`, `status`, `paidAt`, `createdAt`, `updatedAt`, `deletedAt`) SELECT `id`, `number`, `clientId`, `staffId`, `subtotal`, `discount`, `total`, `status`, `paidAt`, `createdAt`, `updatedAt`, `deletedAt` FROM `sale`;--> statement-breakpoint
DROP TABLE `sale`;--> statement-breakpoint
ALTER TABLE `__new_sale` RENAME TO `sale`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_stock_movement` (
	`id` text PRIMARY KEY,
	`productId` text NOT NULL,
	`type` text NOT NULL,
	`quantity` integer NOT NULL,
	`saleId` text,
	`note` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer,
	CONSTRAINT `fk_stock_movement_productId_product_id_fk` FOREIGN KEY (`productId`) REFERENCES `product`(`id`),
	CONSTRAINT `fk_stock_movement_saleId_sale_id_fk` FOREIGN KEY (`saleId`) REFERENCES `sale`(`id`)
);
--> statement-breakpoint
INSERT INTO `__new_stock_movement`(`id`, `productId`, `type`, `quantity`, `saleId`, `note`, `createdAt`, `updatedAt`, `deletedAt`) SELECT `id`, `productId`, `type`, `quantity`, `saleId`, `note`, `createdAt`, `updatedAt`, `deletedAt` FROM `stock_movement`;--> statement-breakpoint
DROP TABLE `stock_movement`;--> statement-breakpoint
ALTER TABLE `__new_stock_movement` RENAME TO `stock_movement`;--> statement-breakpoint
PRAGMA foreign_keys=ON;