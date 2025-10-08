
export interface Product {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  affiliateUrl: string;
  category: string;
}

export interface ArticleContentBlock {
  type: 'heading' | 'paragraph' | 'list';
  text?: string;
  items?: string[];
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  content: ArticleContentBlock[];
}
