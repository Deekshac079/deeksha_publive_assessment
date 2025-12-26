export function mapToCMS(article) {
  return {
    title: article.title,
    english_title: article.title,
    summary: article.contentSnippet || "",
    content: article.content || article.contentSnippet || "",
    primary_category: 1,
    type: "Article",
    status: "Draft",
    meta_data: {
      external_id: article.guid || article.link,
      source: "rss_india"
    }
  };
}
