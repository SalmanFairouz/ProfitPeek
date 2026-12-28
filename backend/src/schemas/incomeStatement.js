const { z } = require("zod");

const LINE_ITEM_KEYS = [
  "revenue",
  "costOfRevenue",
  "grossProfit",
  "researchDevelopment",
  "salesMarketing",
  "generalAdministrative",
  "operatingIncome",
  "interestExpense",
  "incomeTax",
  "netIncome",
];

const lineItemValueSchema = z.object({
  value: z.number(),
  confidence: z.number().min(0).max(1).default(1),
});

const lineItemsSchema = z
  .object(Object.fromEntries(LINE_ITEM_KEYS.map((key) => [key, lineItemValueSchema.optional()])))
  .partial();

const currencySchema = z
  .string()
  .trim()
  .transform((v) => v.toUpperCase())
  .refine((v) => /^[A-Z]{3}$/.test(v), "Currency must be a 3-letter code (e.g. USD)");

const incomeStatementSchema = z.object({
  companyName: z.string().trim().default(""),
  period: z.string().trim().default(""),
  currency: currencySchema.default("USD"),
  lineItems: lineItemsSchema.default({}),
});

// For AI output only: an unusable currency falls back to USD instead of failing the upload.
const extractedIncomeStatementSchema = incomeStatementSchema.extend({
  currency: currencySchema.catch("USD"),
});

module.exports = {
  LINE_ITEM_KEYS,
  lineItemValueSchema,
  lineItemsSchema,
  incomeStatementSchema,
  extractedIncomeStatementSchema,
};
