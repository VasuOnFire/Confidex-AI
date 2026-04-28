import { Schema, model, Types } from "mongoose";

const usageEventSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    action: { type: String, required: true },
    creditsUsed: { type: Number, required: true },
    metadata: { type: Schema.Types.Mixed }
  },
  { timestamps: true }
);

export const UsageEventModel = model("UsageEvent", usageEventSchema);
