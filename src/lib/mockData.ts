export interface SentimentData {
  positive: number;
  neutral: number;
  negative: number;
}

export interface TrendData {
  date: string;
  sentiment: number;
  volume: number;
}

export interface HashtagAnalytics {
  hashtag: string;
  sentiment: SentimentData;
  trendScore: number;
  momentum: "🔥 Trending Fast" | "📈 Gaining Interest" | "📊 Stable" | "📉 Declining";
  topKeywords: string[];
  timeline: TrendData[];
}

export const getMockHashtagData = (hashtag: string): HashtagAnalytics => {
  const hashtagData: Record<string, HashtagAnalytics> = {
    "#AI": {
      hashtag: "#AI",
      sentiment: { positive: 68, neutral: 25, negative: 7 },
      trendScore: 92,
      momentum: "🔥 Trending Fast",
      topKeywords: ["innovation", "future", "technology", "automation", "machine learning", "chatgpt", "digital", "transform"],
      timeline: [
        { date: "Mon", sentiment: 65, volume: 12000 },
        { date: "Tue", sentiment: 70, volume: 15000 },
        { date: "Wed", sentiment: 68, volume: 18000 },
        { date: "Thu", sentiment: 72, volume: 22000 },
        { date: "Fri", sentiment: 75, volume: 28000 },
        { date: "Sat", sentiment: 70, volume: 24000 },
        { date: "Sun", sentiment: 68, volume: 20000 },
      ],
    },
    "#FashionWeek": {
      hashtag: "#FashionWeek",
      sentiment: { positive: 82, neutral: 15, negative: 3 },
      trendScore: 88,
      momentum: "🔥 Trending Fast",
      topKeywords: ["style", "runway", "designer", "paris", "couture", "elegant", "trends", "beauty"],
      timeline: [
        { date: "Mon", sentiment: 78, volume: 8000 },
        { date: "Tue", sentiment: 80, volume: 12000 },
        { date: "Wed", sentiment: 85, volume: 16000 },
        { date: "Thu", sentiment: 88, volume: 20000 },
        { date: "Fri", sentiment: 82, volume: 18000 },
        { date: "Sat", sentiment: 80, volume: 15000 },
        { date: "Sun", sentiment: 78, volume: 12000 },
      ],
    },
    "#MachineLearning": {
      hashtag: "#MachineLearning",
      sentiment: { positive: 72, neutral: 22, negative: 6 },
      trendScore: 85,
      momentum: "📈 Gaining Interest",
      topKeywords: ["AI", "data", "models", "neural", "algorithms", "python", "research", "deep learning"],
      timeline: [
        { date: "Mon", sentiment: 70, volume: 9000 },
        { date: "Tue", sentiment: 72, volume: 11000 },
        { date: "Wed", sentiment: 74, volume: 13000 },
        { date: "Thu", sentiment: 75, volume: 15000 },
        { date: "Fri", sentiment: 73, volume: 14000 },
        { date: "Sat", sentiment: 71, volume: 12000 },
        { date: "Sun", sentiment: 70, volume: 10000 },
      ],
    },
    "#Fitness": {
      hashtag: "#Fitness",
      sentiment: { positive: 76, neutral: 18, negative: 6 },
      trendScore: 78,
      momentum: "📊 Stable",
      topKeywords: ["health", "workout", "gym", "motivation", "wellness", "training", "goals", "lifestyle"],
      timeline: [
        { date: "Mon", sentiment: 75, volume: 14000 },
        { date: "Tue", sentiment: 76, volume: 14500 },
        { date: "Wed", sentiment: 77, volume: 15000 },
        { date: "Thu", sentiment: 76, volume: 14800 },
        { date: "Fri", sentiment: 75, volume: 14200 },
        { date: "Sat", sentiment: 74, volume: 13800 },
        { date: "Sun", sentiment: 76, volume: 14000 },
      ],
    },
  };

  return (
    hashtagData[hashtag] || {
      hashtag,
      sentiment: { positive: 60, neutral: 30, negative: 10 },
      trendScore: 65,
      momentum: "📊 Stable",
      topKeywords: ["trending", "social", "media", "content", "viral", "engagement"],
      timeline: [
        { date: "Mon", sentiment: 58, volume: 5000 },
        { date: "Tue", sentiment: 62, volume: 5500 },
        { date: "Wed", sentiment: 60, volume: 6000 },
        { date: "Thu", sentiment: 65, volume: 6500 },
        { date: "Fri", sentiment: 63, volume: 6200 },
        { date: "Sat", sentiment: 61, volume: 5800 },
        { date: "Sun", sentiment: 60, volume: 5500 },
      ],
    }
  );
};
