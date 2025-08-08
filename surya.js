import express from "express";
import { generateTestSummaries, generateTestCode } from "../services/aiService.js";

const router = express.Router();

router.post("/summaries", async (req, res) => {
    try {
        const { files } = req.body;
        const summaries = await generateTestSummaries(files);
        res.json({ summaries });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post("/code", async (req, res) => {
    try {
        const { summary } = req.body;
        const code = await generateTestCode(summary);
        res.json({ code });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
