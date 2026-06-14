import rateLimit from "express-rate-limit";
import ApiError from "../utils/ApiError.js";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,                  
  standardHeaders: true,     
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(new ApiError(429, "Too many requests. Please slow down."));
  },
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 10,                   
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => {
    next(
      new ApiError(
        429,
        "Too many login attempts. Please wait 15 minutes and try again."
      )
    );
  },
});