import { GoogleGenAI } from "@google/genai";
import { NewsItem, Category } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not defined in the environment.");
  }
  return new GoogleGenAI({ apiKey });
};

// Helper to generate a consistent ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export const fetchNewsByCategory = async (category: Category): Promise<NewsItem[]> => {
  const ai = getClient();
  const modelId = "gemini-2.5-flash"; // Excellent for speed and summarization

  const prompt = `
    You are a professional news editor for a quick-read news app called "Briefly".
    Task: Search for the latest, most important, and trending news stories in the category: "${category}".
    
    Requirements:
    1. Select exactly 5 distinct, high-quality news stories from the last 24-48 hours.
    2. For each story, write a compelling Headline (max 10 words).
    3. Write a concise Summary (approx 60-80 words). The summary must be factual and capture the "who, what, where, when, why".
    4. identify the Source Name (e.g., CNN, The Verge, Reuters).
    5. Estimate how long ago it happened (e.g., "2 hours ago").
    6. CRITICAL: You MUST format the output as a raw text list using the separator "|||ITEM|||" between articles and specific tags for fields.
    
    Format for each item:
    |||ITEM|||
    TITLE: [Insert Headline Here]
    SUMMARY: [Insert Summary Here]
    SOURCE: [Insert Source Name Here]
    TIME: [Insert Time Ago Here]
    
    Do not include any introduction, conclusion, or markdown formatting (like **bold** or # headings) outside the structure. Just the raw data.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }], // Enable Google Search grounding
        temperature: 0.3, // Lower temperature for factual accuracy
      },
    });

    const text = response.text || "";
    
    // Parse the custom text format
    const rawItems = text.split("|||ITEM|||").filter(item => item.trim().length > 0);
    
    const parsedItems: NewsItem[] = rawItems.map(itemText => {
      const titleMatch = itemText.match(/TITLE:\s*(.+)/);
      const summaryMatch = itemText.match(/SUMMARY:\s*(.+)/);
      const sourceMatch = itemText.match(/SOURCE:\s*(.+)/);
      const timeMatch = itemText.match(/TIME:\s*(.+)/);

      const title = titleMatch ? titleMatch[1].trim() : "Unknown Headline";
      // Sanitize title for seed usage
      const seed = title.replace(/[^a-zA-Z0-9]/g, '').substring(0, 20);

      return {
        id: generateId(),
        title: title,
        summary: summaryMatch ? summaryMatch[1].trim() : "Summary unavailable.",
        source: sourceMatch ? sourceMatch[1].trim() : "Briefly AI",
        timeAgo: timeMatch ? timeMatch[1].trim() : "Just now",
        category: category,
        // Using a reliable placeholder service seeded by the title to keep images consistent per article
        imageUrl: `https://picsum.photos/seed/${seed}/800/1000`, 
        // Fallback to a google search for the source URL since direct mapping from grounding chunks in a list is complex
        sourceUrl: `https://www.google.com/search?q=${encodeURIComponent(title)}` 
      };
    });

    return parsedItems;

  } catch (error) {
    console.error("Error fetching news:", error);
    // Return empty array to be handled by UI
    return [];
  }
};