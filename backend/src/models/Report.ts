import { Schema, model, Types } from "mongoose";

const reportSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true },
    ideaId: { type: Types.ObjectId, ref: "Idea", required: true },
    overallScore: { type: Number, required: true },
    fundingScore: { type: Number, required: true },
    recommendation: { type: String, required: true },
    summary: { type: String, required: true },
    sections: {
      market: Schema.Types.Mixed,
      finance: Schema.Types.Mixed,
      execution: Schema.Types.Mixed,
      marketing: Schema.Types.Mixed,
      risk: Schema.Types.Mixed,
      innovation: Schema.Types.Mixed
    },
    disclaimer: {
      type: String,
      default: "AI-generated insights are advisory, not guaranteed."
    }
  },
  { timestamps: true }
);

export const ReportModel = model("Report", reportSchema);
