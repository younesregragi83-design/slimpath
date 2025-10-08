
import React from 'react';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSelect }) => {
  return (
    <div 
      className="bg-wellness-cream/60 rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col cursor-pointer"
      onClick={() => onSelect(article)}
      onKeyPress={(e) => e.key === 'Enter' && onSelect(article)}
      role="button"
      tabIndex={0}
      aria-label={`Read more about ${article.title}`}
    >
      <img className="w-full h-56 object-cover" src={article.imageUrl} alt={article.title} />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-wellness-green mb-2">{article.title}</h3>
        <p className="text-gray-600 flex-grow mb-4">{article.excerpt}</p>
        <div className="mt-auto text-right">
          <span
            className="text-wellness-green font-semibold hover:text-green-700 transition-colors duration-300"
          >
            Read More &rarr;
          </span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
