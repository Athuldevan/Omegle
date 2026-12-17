import { Request, Response } from "express";
import { generateAnonymousToken, hashToken } from "../../utils/helper";

export const createAnonymousSession = async function (
  req: Request,
  res: Response,
) {
  const token = generateAnonymousToken();
  const hashedToken =hashToken(token);
  
  res.cookie("sessionToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 30 * 60 * 1000,
  });

  return res.status(200).json({
    status: "success",
    message: "anonymous session created successfully",
  });
};
