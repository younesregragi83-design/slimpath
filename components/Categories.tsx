
import React from 'react';

interface Category {
    name: string;
    icon: React.FC<{ className?: string }>;
}

const WeightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
);

const NutritionIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.369-2.185z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75a2.25 2.25 0 002.25-2.25a2.25 2.25 0 00-2.25-2.25a2.25 2.25 0 00-2.25 2.25a2.25 2.25 0 002.25 2.25z" />
    </svg>
);

const ExerciseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9v.906a2.25 2.25 0 01-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 001.183 1.981l6.478 3.488m8.868-1.451l6.478-3.488m0 0a2.25 2.25 0 01-2.25 2.25m2.25-2.25v-2.25a2.25 2.25 0 00-2.25-2.25m0 0l-6.478 3.488m-6.478-3.488a2.25 2.25 0 00-2.25 2.25m2.25-2.25v2.25m0 0l6.478 3.488m-6.478-3.488l-6.478-3.488m6.478 3.488l6.478 3.488" />
    </svg>
);

const RecipeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
);

const MindsetIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 21.75l-.648-1.188a2.25 2.25 0 01-1.47-1.47L12.964 18l1.188-.648a2.25 2.25 0 011.47 1.47L16.25 20l.648.562a2.25 2.25 0 011.47-1.47l1.188.648-.648 1.188a2.25 2.25 0 01-1.47 1.47z" />
    </svg>
);


const categories: Category[] = [
    { name: 'Weight Loss Tips', icon: WeightIcon },
    { name: 'Nutrition Guides', icon: NutritionIcon },
    { name: 'Exercise Routines', icon: ExerciseIcon },
    { name: 'Healthy Recipes', icon: RecipeIcon },
    { name: 'Mindset & Motivation', icon: MindsetIcon }
];

interface CategoriesProps {
    onCategorySelect: (category: string) => void;
}

const Categories: React.FC<CategoriesProps> = ({ onCategorySelect }) => {
    return (
        <section id="categories" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-wellness-charcoal">Explore by Category</h2>
                    <p className="text-lg text-gray-600 mt-2">Find the information that matters most to you.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
                    {categories.map((category) => (
                        <button
                            key={category.name}
                            onClick={() => onCategorySelect(category.name)}
                            className="group flex flex-col items-center justify-center text-center p-6 bg-wellness-cream/60 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-wellness-green focus:ring-offset-2"
                        >
                            <category.icon className="h-12 w-12 text-wellness-green mb-4 transition-transform duration-300 group-hover:scale-110" />
                            <h3 className="text-md md:text-lg font-semibold text-wellness-charcoal">{category.name}</h3>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
