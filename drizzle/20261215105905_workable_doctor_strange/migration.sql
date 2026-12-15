CREATE TABLE `staff` (
	`id` text,
	`name` text NOT NULL,
	`role` text NOT NULL,
	`pin` text NOT NULL,
	`commisonRate` integer
);
--> statement-breakpoint
DROP TABLE `users_table`;