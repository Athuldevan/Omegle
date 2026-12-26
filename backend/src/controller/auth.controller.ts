import { NextFunction, Request, Response } from "express";
import { generateAnonymousToken, hashToken } from "../../utils/helper";
import redis from "../config/redis";
import crypto from "crypto";
import AnonymousSession from "../models/anonymousSession.model";

export const createAnonymousSession = async function (
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    //1.Check whether the browser already has a session token
    const existingToken = req.cookies?.sessionToken;

    if (existingToken) {
      const existingTokenHash = hashToken(existingToken);

      const existingSession = await AnonymousSession.findOne({
        tokenHash: existingTokenHash,
        expiresAt: {
          $gt: new Date(),
        },
      });

      // 2. Reuse the existing anonymous identity
      if (existingSession) {
        return res.status(200).json({
          status: "success",
          message: "Existing anonymous session restored",
          userId: existingSession._id.toString(),
        });
      }
    } else {
      const token = generateAnonymousToken();
      const tokenHash = hashToken(token);

      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

      // 4. Save session in MongoDB
      const session = await AnonymousSession.create({
        tokenHash,
        expiresAt,
      });

      // 5. Set token in browser cookie
      res.cookie("sessionToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
      });

      // 6. Return anonymous user ID
      return res.status(201).json({
        status: "success",
        message: "Anonymous session created successfully",
        userId: session._id.toString(),
      });
    }
  } catch (error) {
    next(error);
  }
};
