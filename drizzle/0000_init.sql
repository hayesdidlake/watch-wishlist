CREATE TABLE `adapter_runs` (
	`id` text PRIMARY KEY NOT NULL,
	`adapter` text NOT NULL,
	`status` text NOT NULL,
	`started_at` text NOT NULL,
	`finished_at` text,
	`error` text,
	`items_checked` integer DEFAULT 0 NOT NULL,
	`listings_found` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `alert_rules` (
	`id` text PRIMARY KEY NOT NULL,
	`item_id` text NOT NULL,
	`max_price_cents` integer NOT NULL,
	`currency` text DEFAULT 'USD' NOT NULL,
	`enabled` integer DEFAULT true NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	FOREIGN KEY (`item_id`) REFERENCES `items`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `categories` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `items` (
	`id` text PRIMARY KEY NOT NULL,
	`category_id` text NOT NULL,
	`name` text NOT NULL,
	`brand` text,
	`reference` text,
	`notes` text,
	`role_tag` text,
	`status` text DEFAULT 'wanted' NOT NULL,
	`verified` integer DEFAULT true NOT NULL,
	`movement_type` text,
	`variant` text,
	`size_notes` text,
	`case_diameter_mm` real,
	`case_thickness_mm` real,
	`image_url` text,
	`short_link` text,
	`alert_price_cents` integer,
	`reference_price_cents` integer NOT NULL,
	`reference_price_source` text NOT NULL,
	`reference_price_date` text NOT NULL,
	`last_checked_at` text,
	`placeholder_best_price_cents` integer,
	`condition_badge` text,
	`is_deal` integer DEFAULT false NOT NULL,
	`price_paid_cents` integer,
	`bought_at` text,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `listings` (
	`id` text PRIMARY KEY NOT NULL,
	`item_id` text NOT NULL,
	`source` text NOT NULL,
	`external_id` text,
	`title` text NOT NULL,
	`url` text,
	`price_cents` integer NOT NULL,
	`currency` text DEFAULT 'USD' NOT NULL,
	`condition` text,
	`seller_rating` real,
	`shipping_cents` integer,
	`is_deal` integer DEFAULT false NOT NULL,
	`scraped_at` text NOT NULL,
	`raw_json` text,
	FOREIGN KEY (`item_id`) REFERENCES `items`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `listings_source_external_idx` ON `listings` (`source`,`external_id`);--> statement-breakpoint
CREATE TABLE `notification_logs` (
	`id` text PRIMARY KEY NOT NULL,
	`item_id` text,
	`listing_id` text,
	`channel` text NOT NULL,
	`dedupe_key` text NOT NULL,
	`sent_at` text NOT NULL,
	`payload` text,
	FOREIGN KEY (`item_id`) REFERENCES `items`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`listing_id`) REFERENCES `listings`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `price_snapshots` (
	`id` text PRIMARY KEY NOT NULL,
	`item_id` text NOT NULL,
	`listing_id` text,
	`price_cents` integer NOT NULL,
	`currency` text DEFAULT 'USD' NOT NULL,
	`source` text,
	`captured_at` text NOT NULL,
	FOREIGN KEY (`item_id`) REFERENCES `items`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`listing_id`) REFERENCES `listings`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `search_queries` (
	`id` text PRIMARY KEY NOT NULL,
	`item_id` text NOT NULL,
	`query` text NOT NULL,
	`source` text,
	`active` integer DEFAULT true NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`item_id`) REFERENCES `items`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`id` text PRIMARY KEY NOT NULL,
	`page_title` text DEFAULT 'Wishlist' NOT NULL,
	`banner_image_url` text,
	`sources_json` text DEFAULT '{}' NOT NULL,
	`cadence_hours` integer DEFAULT 6 NOT NULL,
	`notify_channel` text DEFAULT 'ntfy' NOT NULL,
	`min_seller_rating` real,
	`updated_at` text NOT NULL
);
