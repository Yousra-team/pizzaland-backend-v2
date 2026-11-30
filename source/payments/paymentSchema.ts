import * as z from "zod";

export const methods = [ "CASH",
  "ORANGE_MONEY_ONLINE",
  "MOMO_ONLINE",
  "ORANGE_MERCHANT",
  "MOMO_MERCHANT",
  "CARD",
  "PAYROLL_DEDUCTION",
  "YOUSRA_POINTS"
] as const;

export const paymentStatuses = ["pending", "paid","cancelled"] as const;

export const operators = ["CM_ORANGEMONEY" , "CM_MTNMOBILEMONEY"] as const;

export const PAWAPAYPROVIDERENUMS = ["MTN_MOMO_CMR","ORANGE_CMR"];

export const callBackStatus = ["COMPLETED","PROCESSING","FAILED"];

export const providers = ["MONETBILL", "PAWAPAY", "CASH"]

export const paymentDetailsSchema = z.object({
    user : z.string(),
    phone : z.e164(),
    orderNumber : z.string(),
    amount: z.number().int().positive(),
    operator: z.enum(operators), // make it an enum laters
    locale: z.string(), // make it an enum later
});

export const isMyOrderPaidSchema = z.object({
   orderNumber : z.string()
});

export const notifyPaymentSchema = z.object({
   service : z.string(),
   amount : z.number().int().positive(),
   status: z.string(),
   payment_ref: z.string()
});

export const methodSchema = z.enum(methods)

export const paymentSchema = z.object({
   orderNumber : z.string(),
   amount : z.number().int().positive(),
   method: methodSchema,
   provider: z.string(),
});

export const depositSchema = z.object({
  amount: z.int("The amount should be an integer").positive("The amount can not be negative"),
  phoneNumber: z.string().regex(
  /^2376\d{8}$/,
  "Phone number must be in format 2376XXXXXXXX"
),
  provider: z.enum(PAWAPAYPROVIDERENUMS),
  orderNumber: z.string(),
  reference: z.uuidv4("Reference must be valid")
});

export const depositCallBackSchema = z.object({
  depositId : z.uuidv4("Should be a UUIDv4"),
  status: z.enum(callBackStatus,"Must be a known enum"),
  amount : z.int("Must be an integer").positive("Must not be negative"),
  currency : z.string(),
  country: z.string(),
  failureReason: z.object({
    failureCode : z.string(),
    failureMessage: z.string()
  })
});

export const refundSchema = z.object({
  paymentId : z.string(),
  refundId: z.uuidv4(),
  amount: z.int().positive().optional(),
  reason: z.string()
});

export const providerSchema = z.enum(providers)