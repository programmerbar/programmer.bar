// See https://kit.svelte.dev/docs/types#app

// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			// DB client
			db: import('#lib/server/db/drizzle.ts').Database;

			// Auth service
			auth: import('#lib/server/auth/lucia.ts').Auth;

			// Auth
			user: import('lucia').User | null;
			session: import('lucia').Session | null;

			// Auth providers
			feideProvider: import('#lib/server/auth/feide.ts').FeideProvider;

			// Serivces
			boardHistoryService: import('#lib/server/services/board-history.service.ts').BoardHistoryService;
			emailService: import('#lib/server/services/email.service').EmailService;
			statusService: import('#lib/server/services/status.service.ts').StatusService;
			rateLimitService: import('#lib/server/services/rate-limit.service.ts').RateLimitService;
			magicLinkService: import('#lib/server/services/magic-link.service.ts').MagicLinkService;
			invitationService: import('#lib/server/services/invitation.service.ts').InvitationService;
			eventService: import('#lib/server/services/event.service.ts').EventService;
			userService: import('#lib/server/services/user.service.ts').UserService;
			shiftService: import('#lib/server/services/shift.service.ts').ShiftService;
			beerService: import('#lib/server/services/beer.service.ts').BeerService;
			banService: import('#lib/server/services/ban.service.ts').BanService;
			notificationService: import('#lib/server/services/notification.service.ts').NotificationService;
			contactSubmissionService: import('#lib/server/services/contact-submission.service.ts').ContactSubmissionService;
			producerService: import('#lib/server/services/producer.service.ts').ProducerService;
			productTypeService: import('#lib/server/services/product-type.service.ts').ProductTypeService;
			productService: import('#lib/server/services/product.service.ts').ProductService;
			imageService: import('#lib/server/services/image.service.ts').ImageService;
			referralService: import('#lib/server/services/referral.service.ts').ReferralService;
			pendingApplicationService: import('#lib/server/services/pending-application.service.ts').PendingApplicationService;
			pushSubscriptionService: import('#lib/server/services/push-subscription.service.ts').PushSubscriptionService;
			pushNotificationService?: import('#lib/server/services/push-notification.service.ts').PushNotificationService;
		}
		// interface PageData {}
		// interface PageState {}
	}
}

export {};
