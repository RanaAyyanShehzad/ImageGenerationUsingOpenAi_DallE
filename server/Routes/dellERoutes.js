import express from "express";
import OpenAI from "openai";
import { config } from "dotenv";

config({ path: "./config.env" });

const dellERouter = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OpenAI_API_KEY,
});

dellERouter
  .route("/")
  .get((req, res) => {
    res.status(200).send("dellE Router Send");
  })
 .post(async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ message: "Invalid prompt" });
    }

    const result = await openai.images.generate({
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
    });

    res.status(200).json({
      photo: result.data[0].b64_json,
    });

  } catch (error) {
    console.error("OpenAI error:", error);
    res.status(500).json({ message: error.message });
  }
});


export default dellERouter;
