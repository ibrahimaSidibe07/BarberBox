CREATE TABLE `cash_session` (
	`id` text PRIMARY KEY,
	`staffId` text NOT NULL,
	`openedAt` integer NOT NULL,
	`openingCash` integer NOT NULL,
	`closedAt` integer,
	`countedCash` integer,
	`expectedCash` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer
);
--> statement-breakpoint
CREATE TABLE `client` (
	`id` text PRIMARY KEY,
	`firstName` text NOT NULL,
	`lastName` text,
	`phone` text,
	`notes` text,
	`loyaltyPoints` integer DEFAULT 0 NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer
);
--> statement-breakpoint
CREATE TABLE `payment` (
	`id` text PRIMARY KEY,
	`saleId` text NOT NULL,
	`method` text NOT NULL,
	`amount` integer NOT NULL,
	`reference` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer
);
--> statement-breakpoint
CREATE TABLE `product` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`sku` text,
	`salePrice` integer NOT NULL,
	`costPrice` integer NOT NULL,
	`quantity` integer NOT NULL,
	`alertThreshold` integer NOT NULL,
	`isForSale` integer DEFAULT true NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer
);
--> statement-breakpoint
CREATE TABLE `sale_item` (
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
	`deletedAt` integer
);
--> statement-breakpoint
CREATE TABLE `sale` (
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
	`deletedAt` integer
);
--> statement-breakpoint
CREATE TABLE `service` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`price` integer NOT NULL,
	`durationMin` integer NOT NULL,
	`category` text,
	`isActive` integer DEFAULT true NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer
);
--> statement-breakpoint
CREATE TABLE `stock_movement` (
	`id` text PRIMARY KEY,
	`productId` text NOT NULL,
	`type` text NOT NULL,
	`quantity` integer NOT NULL,
	`saleId` text,
	`note` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_staff` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`pin` text NOT NULL,
	`commisonRate` integer,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	`deletedAt` integer
);
--> statement-breakpoint
INSERT INTO `__new_staff`(`id`, `name`, `role`, `pin`, `commisonRate`) SELECT `id`, `name`, `role`, `pin`, `commisonRate` FROM `staff`;--> statement-breakpoint
DROP TABLE `staff`;--> statement-breakpoint
ALTER TABLE `__new_staff` RENAME TO `staff`;--> statement-breakpoint
PRAGMA foreign_keys=ON;