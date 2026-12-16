/**
 * The one bug every screen on the Errors page tells, so the hero and the sections agree: release
 * v2.41.1 of northwind's shop-api lets guests check out without an address, and the tax line
 * crashes on it. Numbers are an example, kept consistent across screens.
 */

export const BUG = {
  type: "AttributeError",
  message: "'NoneType' object has no attribute 'country'",
  culprit: "checkout/tax.py in tax_for",
  app: "shop-api",
  events: 512,
  consumers: 38,
  release: "v2.41.1",
  env: "production",
} as const;

/** The in-app frames, innermost first, the way apiLens lists them (file:line in function). */
export const FRAMES: { loc: string; code: string; hot?: boolean }[] = [
  { loc: "checkout/tax.py:42 in tax_for", code: "rate = RATES[cart.address.country]", hot: true },
  { loc: "checkout/service.py:118 in place_order", code: "tax = tax_for(cart)" },
  { loc: "api/checkout.py:31 in create_checkout", code: "order = place_order(cart, user)" },
];

/** The latest request that raised it. */
export const REQUEST = {
  status: 500,
  method: "POST",
  path: "/api/checkout",
  when: "2 min ago",
  consumer: "cus_4821",
  trace: "4bf92f3577b3",
} as const;
