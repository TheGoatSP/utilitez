import express from "express";
import cors from "cors";
import { providers } from "./providers.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "utilitez-api" });
});

app.get("/providers", (req, res) => {
  res.json({ count: providers.length, providers });
});

app.get("/providers/search", (req, res) => {
  const state = (req.query.state || "").toUpperCase().trim();
  const type = (req.query.type || "").toLowerCase().trim();
  const zip = (req.query.zip || "").trim();

  let results = providers;
  
  // Filter by zip code first (most specific)
  if (zip) {
    results = results.filter(p => p.zipCodes && p.zipCodes.includes(zip));
  }
  
  // Then by state
  if (state) results = results.filter(p => p.state === state);
  
  // Then by type
  if (type) results = results.filter(p => p.type.toLowerCase().includes(type));

  res.json({ count: results.length, providers: results, searchedZip: zip || null });
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Utilitez API running: http://localhost:${PORT}`);
});
