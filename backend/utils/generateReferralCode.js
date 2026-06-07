import crypto from "crypto";

export const generateLargeReferralCode = (prefix) => {
  const year = new Date().getFullYear();

  const part1 = crypto.randomBytes(2).toString("hex").toUpperCase(); 
  const part2 = crypto.randomBytes(2).toString("hex").toUpperCase(); 
  const part3 = crypto.randomBytes(1).toString("hex").toUpperCase();

  return `${prefix}-${year}-${part1}-${part2}-${part3}`;
};
