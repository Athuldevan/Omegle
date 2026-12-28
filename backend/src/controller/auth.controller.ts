import { NextFunction, Request, Response } from "express";
import { generateAnonymousToken, hashToken } from "../../utils/helper";
import AnonymousSession from "../models/anonymousSession.model";
import { AppError } from "../../utils/AppError";

//POST /api/auth/anonymous

export const createAnonymousSession = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const existingToken = req.cookies?.sessionToken;

    if (existingToken) {
      const existingTokenHash = hashToken(existingToken);

      const existingSession = await AnonymousSession.findOne({
        tokenHash: existingTokenHash,
        expiresAt: { $gt: new Date() },
      });

      if (existingSession) {
        return res.status(200).json({
          status: "success",
          message: "Existing anonymous session restored",
          userId: existingSession._id.toString(),
        });
      }
    }

    // Create a new session if no valid session exists
    const token = generateAnonymousToken();
    const tokenHash = hashToken(token);

    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const session = await AnonymousSession.create({
      tokenHash,
      expiresAt,
    });

    res.cookie("sessionToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      status: "success",
      message: "Anonymous session created successfully",
      userId: session._id.toString(),
    });
  } catch (error) {
    next(error);
  }
};


//GET:  /api/auth/anonymous
export const getAnonymousSession = async function name(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.cookies?.sessionToken;
  const hashedToken = hashToken(token);

  if (!token)
    throw new AppError(
      "No session found, or session expired, please try again later",
    );

  const session = await AnonymousSession.findOne({
    tokenHash: hashedToken,
    expiresAt: { $gt: new Date() },
  }).select("_id");

  if (!session) throw new AppError("No such session found");

  return res.status(200).json({
    status: "success",
    message: "session found",
    data: session,
  });
};
