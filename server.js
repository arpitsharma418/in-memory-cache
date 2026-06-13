import express from "express";
import { InMemoryCache } from "./cache.js";

const app = express();

const cache = new InMemoryCache();

app.get("/user", (req, res) => {
  const cached = cache.get("user");

  if (cached) {
    return res.json({
      source: "cache",
      data: cached,
    });
  }

  const user = {
    name: "Arpit",
    age: 21,
  };

  cache.set("user", user, 60000);

  return res.json({
    source: "database",
    data: user,
  });
});

app.delete("/user", (req, res) => {
  cache.delete(key);

  return null;
});

app.listen(3000, () => {
  console.log("Server is listing on port 3000");
});
