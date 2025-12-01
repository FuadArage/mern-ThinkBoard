import ratelimit from "../config/upstash.js";

const ratelimiter = async (req, res, next) => {
  try {
    const { success } = await ratelimit.limit("my-limit-key");

    if (!success) {
      return res.status(429).json({
        message: "Too many requests, please try again later",
      });
    }

    // Only call next() if the request is allowed
    return next();
  } catch (error) {
    console.log("Rate limit error", error);
    return next(error); // only call once
  }
};

export default ratelimiter;
