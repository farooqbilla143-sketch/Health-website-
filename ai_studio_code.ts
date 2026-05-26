export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  name: string;
  result: string;
  location: string;
  story: string;
  imageUrl: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  category: string;
  prepTime: string;
  calories: number;
  difficulty: string;
  imageUrl: string;
  ingredients: string[];
  instructions: string[];
  benefits: string;
}

export interface BlogItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

export interface DietPlanItem {
  id: string;
  name: string;
  duration: string;
  tagline: string;
  description: string;
  suitability: string[];
  breakfast: string;
  lunch: string;
  dinner: string;
  snack: string;
  benefits: string;
}