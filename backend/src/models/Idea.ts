import { Schema, model, Types } from "mongoose";

const ideaSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    encryptedPayload: {
      data: { type: String, required: true },
      iv: { type: String, required: true },
      tag: { type: String, required: true }
    },
    confidentialMode: { type: Boolean, default: true },
    autoDeleteAt: { type: Date },
    status: { type: String, enum: ["pending", "analyzing", "completed", "failed"], default: "pending" },
    latestReportId: { type: Types.ObjectId, ref: "Report" }
  },
  { timestamps: true }
);

export const IdeaModel = model("Idea", ideaSchema);
