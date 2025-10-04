import { Request } from "express";

export const getClientIp = (req: Request): string => {
  const forwarded = req.headers["x-forwarded-for"];

  if (typeof forwarded === "string") return forwarded.split(",")[0]?.trim()!; // The first ip in the list

  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string") return realIp;

  return req.socket.remoteAddress as string;
};
