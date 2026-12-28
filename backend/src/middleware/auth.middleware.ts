import { NextFunction, Request, Response } from "express";
import { hashToken } from "../../utils/helper";
import AnonymousSession from "../models/anonymousSession.model";

export const anonymousAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies?.sessionToken;

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "Anonymous session required",
      });
    }

    const tokenHash = hashToken(token);

    const session = await AnonymousSession.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    }).select("_id");

    if (!session) {
      return res.status(401).json({
        status: "error",
        message: "Invalid or expired session",
      });
    }

    req.userId = session._id.toString();

    next();
  } catch (error) {
    next(error);
  }
};