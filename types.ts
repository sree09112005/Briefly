export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  timeAgo: string;
  category: string;
  imageUrl?: string;
  sourceUrl?: string; // URL extracted or search link
}

export enum Category {
  TOP_STORIES = 'Top Stories',
  TECHNOLOGY = 'Technology',
  BUSINESS = 'Business',
  SPORTS = 'Sports',
  ENTERTAINMENT = 'Entertainment',
  SCIENCE = 'Science',
  HEALTH = 'Health',
  WORLD = 'World'
}

export interface FetchNewsResponse {
  items: NewsItem[];
  groundingUrls: string[];
}