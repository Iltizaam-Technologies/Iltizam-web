export type PlanInterval = "monthly" | "yearly"

/** What the Whop plans charge, in US dollars. Whop shows buyers the price in their own currency. */
export const PRO_PLANS: Record<PlanInterval, { name: string; price: string; period: string }> = {
  monthly: { name: "Monthly", price: "$15", period: "per month" },
  yearly: { name: "Yearly", price: "$160", period: "per year" },
}

export function toPlanInterval(value: unknown): PlanInterval {
  return value === "yearly" ? "yearly" : "monthly"
}
