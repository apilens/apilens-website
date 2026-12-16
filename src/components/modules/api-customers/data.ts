/**
 * One made-up morning, shared by every screen on the page so the numbers agree: orders-api starts
 * answering 503 at 09:02 and is fixed at 09:16. 212 requests fail: 188 from Northwind Traders,
 * 19 from Tailspin Toys, 5 from Fabrikam. The company names are Microsoft's well-known sample
 * names, clearly examples, never real customers.
 */

export type Customer = {
  id: string;
  name: string;
  group: string;
  requests: string;
  c4: [string, string];
  c5: [string, string];
  db: string;
  http: string;
  seen: string;
  /** The one row the page is about. */
  hot?: boolean;
};

/** The Consumers list for the last hour in production, sorted by requests, as the app sorts it. */
export const CUSTOMERS: Customer[] = [
  { id: "contoso", name: "Contoso", group: "Enterprise", requests: "21,480", c4: ["64", "0.3%"], c5: ["0", ""], db: "12 ms", http: "48 ms", seen: "just now" },
  { id: "northwind", name: "Northwind Traders", group: "Enterprise", requests: "8,412", c4: ["31", "0.4%"], c5: ["188", "2.2%"], db: "14 ms", http: "61 ms", seen: "just now", hot: true },
  { id: "fabrikam", name: "Fabrikam", group: "Pro", requests: "6,102", c4: ["118", "1.9%"], c5: ["5", "0.1%"], db: "11 ms", http: "52 ms", seen: "1 min ago" },
  { id: "tailspin", name: "Tailspin Toys", group: "Pro", requests: "2,388", c4: ["22", "0.9%"], c5: ["19", "0.8%"], db: "13 ms", http: "57 ms", seen: "3 min ago" },
  { id: "adventure-works", name: "Adventure Works", group: "Free", requests: "914", c4: ["5", "0.5%"], c5: ["0", ""], db: "9 ms", http: "–", seen: "6 min ago" },
];
