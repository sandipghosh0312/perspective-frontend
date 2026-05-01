/**
 * Global type definitions for the Perspective application
 * All shared types should be defined here
 */

// ============================================================================
// MESSAGE TYPES
// ============================================================================

export type MessageRole = "user" | "assistant";

export type Message = {
  role: MessageRole;
  content?: string;
  summary?: string;
  proHeader?: string;
  conHeader?: string;
  pro?: string[];
  con?: string[];
  deepDive?: string;
};

// ============================================================================
// AI STATE TYPES
// ============================================================================

export type AIState = "idle" | "thinking" | "analysing" | "done" | "error";

// ============================================================================
// PERSPECTIVE CARD TYPES
// ============================================================================

export type PerspectiveCardType = "Pro" | "Con";

export type PerspectiveCardProps = {
  type: PerspectiveCardType;
  color: string;
  border: string;
  points: string[];
  header?: string;
};

// ============================================================================
// NAVBAR TYPES
// ============================================================================

export type NavbarProps = {
  aiState: AIState;
};

// ============================================================================
// PRICING PLAN TYPES
// ============================================================================

export type PricingPlan = {
  title: string;
  price: string;
  period?: string;
  description: string;
  popular?: boolean;
  features: string[];
};

// ============================================================================
// LINK TYPES
// ============================================================================

export type NavLink = {
  name: string;
  path: string;
};

export type FooterLink = [string, string];

// ============================================================================
// CONTACT TYPES
// ============================================================================

export type ContactInfo = {
  title: string;
  email: string;
};

// ============================================================================
// FAQ TYPES
// ============================================================================

export type FAQItem = {
  question: string;
  answer: string;
};

// ============================================================================
// COMPANY VALUE TYPES
// ============================================================================

export type CompanyValue = [string, string];

// ============================================================================
// EXAMPLE TYPES
// ============================================================================

export type ExamplePrompt = [string, string];

// ============================================================================
// FEATURE TYPES
// ============================================================================

export type Feature = [string, string];

// ============================================================================
// STEP TYPES
// ============================================================================

export type Step = [string, string];