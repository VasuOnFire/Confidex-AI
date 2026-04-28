import { IdeaModel } from "../models/Idea";
import { ReportModel } from "../models/Report";
import { logger } from "../utils/logger";

export const startAutoDeleteWorker = () => {
  setInterval(async () => {
    const now = new Date();
    const ideas = await IdeaModel.find({ autoDeleteAt: { $lte: now } }).select("_id latestReportId");
    if (ideas.length) {
      await IdeaModel.deleteMany({ _id: { $in: ideas.map((i) => i._id) } });
      await ReportModel.deleteMany({
        _id: { $in: ideas.map((i) => i.latestReportId).filter(Boolean) }
      });
      logger.info(`Auto-deleted ${ideas.length} expired confidential ideas and linked reports.`);
    }
  }, 60_000);
};
