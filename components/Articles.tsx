
import React from 'react';
import type { Article } from '../types';
import ArticleCard from './ArticleCard';

interface ArticlePreviewProps {
  articles: Article[];
  onViewAllClick: () => void;
  onArticleSelect: (article: Article) => void;
}

const ArticlePreview: React.FC<ArticlePreviewProps> = ({ articles, onViewAllClick, onArticleSelect }) => {
  return (
    <section id="articles" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
           <h2 className="text-4xl font-bold text-wellness-charcoal mb-2">
             <span className="text-wellness-green inline-block border-b-2 border-wellness-green/40 pb-1">
               Your Wellness Guide
             </span>
           </h2>
          <p className="text-lg text-gray-600 mt-2">Expert insights and practical advice to help you build lasting, healthy habits.</p>
        </div>
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} onSelect={onArticleSelect} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-600 text-xl">No articles found.</p>
          </div>
        )}
        <div className="text-center mt-12">
            <button
                onClick={onViewAllClick}
                className="bg-wellness-green text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
                View All Articles
            </button>
        </div>
      </div>
    </section>
  );
};

export default ArticlePreview;