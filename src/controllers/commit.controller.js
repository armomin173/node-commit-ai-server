import { generateCommitFromDiff } from "../services/hf.service.js";

export const generateCommit = async (req, res, next) => {
  try {
    const { diff } = req.body;

    if (!diff) {
      return res.status(400).json({ error: "diff is required" });
    }

    const result = await generateCommitFromDiff(diff);

    res.json(result);
  } catch (err) {
    next(err);
  }
};
