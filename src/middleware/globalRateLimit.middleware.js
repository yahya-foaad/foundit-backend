import rateLimit from "express-rate-limit";

// Global API rate limiter: limits requests per IP within a time window.
// NOTE: app.set("trust proxy", 1) is already set in src/app.js, so req.ip is the real client IP.
export const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute (use 15 * 60 * 1000 for 15 minutes)
  max: 100, // max requests per IP per window (raise it, e.g. 300, if you use a 15 min window)
  standardHeaders: true, // RateLimit-* headers
  legacyHeaders: false, // disable X-RateLimit-* headers
  handler: (req, res) => {
    res.status(429).json({
      status: 429,
      message: "Too many requests, please try again later.",
      data: null,
    });
  },
});

export default apiLimiter;
