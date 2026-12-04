CREATE INDEX `event_date_idx` ON `event` (`date`);--> statement-breakpoint
CREATE INDEX `shift_event_id_idx` ON `shift` (`event_id`);--> statement-breakpoint
CREATE INDEX `user_shift_shift_id_idx` ON `user_shift` (`shift_id`);