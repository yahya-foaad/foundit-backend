import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: "محاولات كتير، جرّب بعد 15 دقيقة" },
});

// export const registerLimiter = rateLimit({
//   windowMs: 60 * 60 * 1000,
//   limit: 5,
//   message: { message: "محاولات تسجيل كتير، جرّب بعد ساعة" },
// });
