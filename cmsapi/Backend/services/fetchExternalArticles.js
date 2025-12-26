import Parser from "rss-parser";

const parser = new Parser();

export async function fetchExternalArticles() {
  console.log("🔄 Fetching external articles (RSS)...");

  const feed = await parser.parseURL(
    "https://demo-publishers.publive.io/rss/categories/india"
  );

  const articles = feed.items || [];

  console.log(`✅ Fetched ${articles.length} articles from RSS`);

  return articles;
}
