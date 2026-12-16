import { z } from "zod";

function dollarsToCents(value: number) {
  return Math.round(value * 100);
}

const moneyDollars = z.coerce.number().finite().nonnegative();

export const categoryInputSchema = z.object({
  name: z.string().trim().min(1).max(80),
  sortOrder: z.coerce.number().int().optional(),
});

export const itemInputSchema = z.object({
  categoryId: z.string().min(1),
  name: z.string().trim().min(1).max(160),
  brand: z.string().trim().max(80).optional().nullable(),
  reference: z.string().trim().max(80).optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
  roleTag: z
    .enum(["Everyday", "Dress", "Sport"])
    .optional()
    .nullable()
    .or(z.literal("")),
  status: z.enum(["wanted", "watching", "bought"]).optional(),
  verified: z.coerce.boolean().optional(),
  movementType: z
    .enum(["quartz", "automatic", "unknown"])
    .optional()
    .nullable()
    .or(z.literal("")),
  variant: z.string().trim().max(80).optional().nullable(),
  sizeNotes: z.string().trim().max(80).optional().nullable(),
  caseDiameterMm: z.coerce.number().positive().optional().nullable(),
  caseThicknessMm: z.coerce.number().positive().optional().nullable(),
  imageUrl: z.string().trim().max(500).optional().nullable(),
  shortLink: z.string().trim().max(160).optional().nullable(),
  alertPriceDollars: moneyDollars.optional().nullable(),
  /** Required on create; required on edit too. */
  referencePriceDollars: moneyDollars,
  referencePriceSource: z.string().trim().min(1).max(120),
  referencePriceDate: z.string().min(1),
});

export const boughtInputSchema = z.object({
  bought: z.boolean(),
  pricePaidDollars: moneyDollars.optional().nullable(),
});

export function toItemDbFields(input: z.infer<typeof itemInputSchema>) {
  return {
    categoryId: input.categoryId,
    name: input.name,
    brand: emptyToNull(input.brand),
    reference: emptyToNull(input.reference),
    notes: emptyToNull(input.notes),
    roleTag: emptyToNull(input.roleTag),
    status: input.status ?? "wanted",
    verified: input.verified ?? true,
    movementType: emptyToNull(input.movementType),
    variant: emptyToNull(input.variant),
    sizeNotes: emptyToNull(input.sizeNotes),
    caseDiameterMm: input.caseDiameterMm ?? null,
    caseThicknessMm: input.caseThicknessMm ?? null,
    imageUrl: emptyToNull(input.imageUrl),
    shortLink: emptyToNull(input.shortLink),
    alertPriceCents:
      input.alertPriceDollars == null
        ? null
        : dollarsToCents(input.alertPriceDollars),
    referencePriceCents: dollarsToCents(input.referencePriceDollars),
    referencePriceSource: input.referencePriceSource,
    referencePriceDate: new Date(input.referencePriceDate).toISOString(),
  };
}

function emptyToNull(value: string | null | undefined) {
  if (value == null) return null;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

export { dollarsToCents };
