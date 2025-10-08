
import React from 'react';
import type { Article } from '../types';
import ArticleCard from './ArticleCard';

interface AllArticlesPageProps {
    articles: Article[];
    onBack: () => void;
    onArticleSelect: (article: Article) => void;
}

const AllArticlesPage: React.FC<AllArticlesPageProps> = ({ articles, onBack, onArticleSelect }) => {
    // Group articles by category
    const articlesByCategory = articles.reduce((acc, article) => {
        const category = article.category || 'Uncategorized';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(article);
        return acc;
    }, {} as Record<string, Article[]>);

    const categoryOrder = ['Weight Loss Tips', 'Nutrition Guides', 'Exercise Routines', 'Healthy Recipes', 'Mindset & Motivation'];

    const sortedCategories = Object.keys(articlesByCategory).sort((a, b) => {
        const indexA = categoryOrder.indexOf(a);
        const indexB = categoryOrder.indexOf(b);
        if (indexA === -1) return 1;
        if (indexB === -1) return -1;
        return indexA - indexB;
    });
    
    // Helper to create a URL-friendly ID
    const createIdFromString = (str: string) => {
        return str.toLowerCase()
            .replace(/\s&\s/g, '-')
            .replace(/\s/g, '-');
    };

    return (
        <main className="bg-white min-h-screen animate-fade-in">
            <div className="container mx-auto px-6 py-16">
                <div className="flex flex-col md:flex-row justify-between md:items-center mb-12 border-b pb-4 border-slate-200">
                    <div className="mb-4 md:mb-0">
                        <h1 className="text-4xl md:text-5xl font-bold text-wellness-charcoal">Article Library</h1>
                        <p className="text-lg text-gray-600 mt-2">Explore our collection of wellness articles.</p>
                    </div>
                    <button
                        onClick={onBack}
                        className="bg-slate-100 text-wellness-charcoal font-semibold py-2 px-6 rounded-lg hover:bg-slate-200 transition-colors duration-300 flex items-center space-x-2 self-start md:self-center"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Back to Home</span>
                    </button>
                </div>

                {sortedCategories.map((category) => (
                    <section key={category} className="mb-16">
                        <h2 id={createIdFromString(category)} className="text-3xl font-bold text-wellness-green mb-8 pb-2 border-b-2 border-wellness-green/20 scroll-mt-24">{category}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {articlesByCategory[category].map(article => (
                                <ArticleCard key={article.id} article={article} onSelect={onArticleSelect} />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
             <style>{`
                @keyframes fade-in {
                  from { opacity: 0; transform: translateY(10px); }
                  to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                  animation: fade-in 0.5s ease-out forwards;
                }
             `}</style>
        </main>
    );
};

export default AllArticlesPage;
