import mongoose, { Schema, Document } from "mongoose";

export interface IAnonymousSession extends Document {
  tokenHash: string;
  expiresAt: Date;
  createdAt: Date;
}


const anonymousSessionSchema = new Schema<IAnonymousSession>(
  {
    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  },
);

anonymousSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const AnonymousSession = mongoose.model<IAnonymousSession>(
  "AnonymousSession",
  anonymousSessionSchema,
);

export default AnonymousSession;
