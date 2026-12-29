export type AppLocale = "uz" | "ru" | "en";
export type PlanTier = "standard" | "pro";
export type BillingInterval = "monthly" | "quarterly";

/**
 * Global feature flag for the payment & subscription system.
 * Set to `false` so QuizArena is 100% free for every registered user.
 * All payment backend routes, libraries, and SQL migrations remain intact
 * and can be safely re-enabled by flipping this flag back to `true`.
 */
export const PAYMENTS_ENABLED = false;

/**
 * English categories removed from Ta'lim fanlari -> Ingliz tili.
 */
export const REMOVED_ENGLISH_CATEGORY_SLUGS = [
  "writing",
  "listening",
  "speaking",
  "phrasal-verbs",
  "pronunciation",
  "ielts",
  "general-english",
  "academic-english",
] as const;

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "QuizArena",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  defaultLocale: "uz" as AppLocale,
  locales: ["uz", "ru", "en"] as const,
  localeCookieName: "quizflow_locale",
} as const;

export const STANDARD_QUESTION_TYPES = ["single_choice", "true_false"] as const;

export interface PlanConfig {
  id: PlanTier;
  monthlyPriceUzs: number | null;
  monthlyRegularUzs: number | null;
  quarterlyPriceUzs: number | null;
  quarterlyRegularUzs: number | null;
  limits: {
    maxQuizzes: number | null; // null = unlimited
    maxLiveParticipants: number;
    allowAdvancedQuestionTypes: boolean;
    allowMediaQuestions: boolean;
    allowExportCsv: boolean;
    allowDetailedAnalytics: boolean;
  };
}

/**
 * Administrative plan configuration (preserved for future re-enablement).
 * Prices are in Uzbek so'm (UZS), converted from USD ($3.99 / $5.59 and $10.99 / $16.77).
 */
export const PLAN_CONFIG: Record<PlanTier, PlanConfig> = {
  standard: {
    id: "standard",
    monthlyPriceUzs: null,
    monthlyRegularUzs: null,
    quarterlyPriceUzs: null,
    quarterlyRegularUzs: null,
    limits: {
      maxQuizzes: 5,
      maxLiveParticipants: 15,
      allowAdvancedQuestionTypes: false,
      allowMediaQuestions: false,
      allowExportCsv: false,
      allowDetailedAnalytics: false,
    },
  },
  pro: {
    id: "pro",
    monthlyPriceUzs: 48000,
    monthlyRegularUzs: 68000,
    quarterlyPriceUzs: 133000,
    quarterlyRegularUzs: 204000,
    limits: {
      maxQuizzes: null,
      maxLiveParticipants: 200,
      allowAdvancedQuestionTypes: true,
      allowMediaQuestions: true,
      allowExportCsv: true,
      allowDetailedAnalytics: true,
    },
  },
};
