import type { AppLocale, BillingInterval, PlanTier } from "@/config/site";

export type UserRole = "teacher" | "student" | "admin";
export type SubscriptionStatus =
  | "active"
  | "trialing"
  | "past_due"
  | "canceled"
  | "expired"
  | "pending";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  role: UserRole | null;
  preferred_locale: AppLocale;
  institution_name: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: PlanTier;
  status: SubscriptionStatus;
  billing_interval: BillingInterval | null;
  provider: string;
  provider_customer_id: string | null;
  provider_subscription_id: string | null;
  current_period_start: string;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  created_at: string;
  updated_at: string;
}

export interface PaymentEvent {
  id: string;
  user_id: string | null;
  subscription_id: string | null;
  provider: string;
  provider_event_id: string;
  event_type: string;
  amount_minor: number | null;
  currency: string | null;
  status: string;
  verified: boolean;
  created_at: string;
}

export interface Subject {
  id: string;
  slug: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  description_uz: string;
  description_ru: string;
  description_en: string;
  accent_color: string;
  sort_order: number;
  is_active: boolean;
}
