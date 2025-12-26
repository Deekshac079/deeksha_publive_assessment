import axios from "axios";

const CMS_BASE_URL =
  "https://cms.thepublive.com/publisher/{publisher_id}/v1/post/";

export async function publishToCMS(payload) {
  try {
    console.log("🚀 Publishing to CMS:", payload.title);

    const response = await axios.post(CMS_BASE_URL, payload, {
      headers: {
        api_key: process.env.CMS_API_KEY,
        api_secret: process.env.CMS_API_SECRET,
        "Content-Type": "application/json"
      },
      timeout: 10000
    });

    console.log("✅ Published:", response.data?.id);
    return { success: true, data: response.data };

  } catch (error) {
    console.error(
      "❌ CMS publish failed:",
      payload.title,
      error.message
    );

    return {
      success: false,
      reason: error.message
    };
  }
}
