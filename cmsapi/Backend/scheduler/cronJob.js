import cron from "node-cron";
import "../../src/index.js";

cron.schedule("*/30 * * * *", () => {
  console.log("⏰ Running scheduled ingestion");
});