import React, { useEffect, useState } from 'react';
import type { Article, ArticleContentBlock } from '../types';

interface ArticlePageProps {
    article: Article;
    onBack: () => void;
}

const renderContentBlock = (block: ArticleContentBlock, index: number) => {
    switch (block.type) {
        case 'heading':
            return <h2 key={index} className="text-2xl md:text-3xl font-bold text-wellness-charcoal mt-8 mb-4">{block.text}</h2>;
        case 'paragraph':
            return <p key={index} className="text-lg text-gray-700 leading-relaxed mb-4">{block.text}</p>;
        case 'list':
            return (
                <ul key={index} className="list-disc list-inside space-y-2 mb-4 pl-4 text-lg text-gray-700">
                    {block.items?.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            );
        default:
            return null;
    }
};

const ArticlePage: React.FC<ArticlePageProps> = ({ article, onBack }) => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            if (windowHeight > 0) {
              const scroll = `${(totalScroll / windowHeight) * 100}`;
              setScrollProgress(Number(scroll));
            } else {
              setScrollProgress(100); // Page isn't scrollable
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Run once on mount to set initial state if not scrollable
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const originalTitle = document.title;
        const metaDescription = document.querySelector('meta[name="description"]');
        const originalDescription = metaDescription ? metaDescription.getAttribute('content') : null;

        document.title = `${article.title} | SlimPath`;
        if (metaDescription) {
            metaDescription.setAttribute('content', article.excerpt);
        }

        return () => {
            document.title = originalTitle;
            if (metaDescription && originalDescription) {
                metaDescription.setAttribute('content', originalDescription);
            }
        };
    }, [article]);

    return (
        <main className="bg-white min-h-screen animate-fade-in">
            <div className="fixed top-0 left-0 w-full h-1.5 bg-slate-200 z-50" role="progressbar" aria-valuenow={scrollProgress} aria-valuemin={0} aria-valuemax={100}>
                <div 
                    className="h-full bg-wellness-green transition-all duration-150" 
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>
            <div className="container mx-auto px-6 py-12 md:py-16 pt-20">
                <div className="max-w-4xl mx-auto">
                    <button
                        onClick={onBack}
                        className="text-wellness-green font-semibold hover:text-green-700 transition-colors duration-300 flex items-center space-x-2 mb-8"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span>Back to Articles</span>
                    </button>

                    <article>
                        <header>
                            <span className="text-wellness-green font-semibold">{article.category}</span>
                            <h1 className="text-4xl md:text-5xl font-bold text-wellness-charcoal my-4 leading-tight">{article.title}</h1>
                        </header>

                        <img 
                            src={article.imageUrl} 
                            alt={article.title}
                            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg my-8"
                        />

                        <div className="prose prose-lg max-w-none">
                            {article.content.map(renderContentBlock)}
                        </div>
                    </article>

                    <section id="comments" className="mt-16 pt-8 border-t-2 border-slate-100">
                        <h2 className="text-3xl font-bold text-wellness-charcoal mb-6">Comments</h2>
                        <div className="bg-slate-50 p-8 rounded-lg text-center">
                            <p className="text-gray-600">Comments are coming soon! We'd love to hear your thoughts in the future.</p>
                        </div>
                    </section>
                </div>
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

export default ArticlePage;