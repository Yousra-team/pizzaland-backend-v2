import { Router } from "express";
import {
  initiatePayment,
  notifyPayment,
  isMyOrderPaid,
  CreatePayment,
  makeDeposits,
  depositCallBack,
  refund
} from "./payment.js";
// import { authenticate } from "../auth/auth.middleware.js"; // adjust path to your real auth middleware

const router = Router();

// ─── Public ──────────────────────────────────────────────
// Monetbil webhook. Must stay unauthenticated — Monetbil has no JWT.
// It is protected by the service-key check inside notifyPayment.
router.post("/notify", notifyPayment);
router.post("/deposits/callback", depositCallBack) // Pawapay
//router.post("/payouts/callback")
//router.post("/refunds/callback")
//router.post("/checkouts/callback")

// ─── Protected ───────────────────────────────────────────
// Customer or cashier starts a payment attempt
router.post("/initiate/online", /* authenticate, */ initiatePayment);
router.post("/initiate", CreatePayment);
router.post("/deposits" , makeDeposits) // PawaPay
//router.post("/payouts")
router.post("/refunds" , refund)




// Check whether an order has been fully paid
router.get("/status/:orderNumber", /* authenticate, */ isMyOrderPaid);

export default router;