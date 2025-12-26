import { fetchExternalArticles } from "./services/fetchExternalArticles.js";
import { mapToCMS } from "./services/mapToCMS.js";
import { publishToCMS } from "./services/publishToCMS.js";
import { isDuplicate, markAsIngested } from "./services/deduplicate.js";
import "dotenv/config";


async function runIngestion() {
  console.log("🏁 Ingestion started");

  const articles = await fetchExternalArticles();

  if (!articles.length) {
    console.log("⚠️ No articles received");
    return;
  }

  for (const article of articles) {
    const externalId = article.guid || article.link;

    // 1️⃣ Deduplication FIRST
    if (isDuplicate(externalId)) {
      console.log("⏭️ Duplicate skipped:", article.title);
      continue;
    }

    // 2️⃣ Map external article → CMS format
    const cmsPayload = mapToCMS(article);

    // 3️⃣ Publish to CMS (graceful failure handling)
    const result = await publishToCMS(cmsPayload);

    if (result.success) {
      markAsIngested(externalId);
    } else {
      console.log("📝 Article saved for retry:", article.title);
    }
  }

  console.log("✅ Ingestion completed");
}

runIngestion();
