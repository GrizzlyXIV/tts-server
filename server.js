import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const API_KEY = process.env.ELEVENLABS_API_KEY;

app.post("/tts", async (req, res) => {
  const { text, voice_id } = req.body;

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voice_id}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      }
    );

    if (!response.ok) {
      return res.status(500).send("TTS error");
    }

    const audio = await response.arrayBuffer();

    res.set("Content-Type", "audio/mpeg");
    res.send(Buffer.from(audio));
  } catch (err) {
    res.status(500).send("Server error");
  }
});

app.listen(3000, () => console.log("Server running"));
