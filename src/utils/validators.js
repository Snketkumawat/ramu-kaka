export const sanitizeMobile = (v = "") =>
  String(v).replace(/\D/g, "").slice(0, 10);

export const isValidMobile = (v = "") => /^[1-9]\d{9}$/.test(v);

export const isValidEmail = (v = "") => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export const isValidName = (v = "") => v.trim().length >= 3;

export const sanitizeName = (v = "") => v.replace(/[^a-zA-Z\s]/g, "");

export const isValidOtp = (v = "") => v.length === 6;

export const sanitizeOtp = (v = "") => v.replace(/\D/g, "").slice(0, 6);
