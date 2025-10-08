
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import About from './components/About';
import ArticlePreview from './components/Articles';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AIHealthAssistant from './components/AIHealthAssistant';
import AllArticlesPage from './components/AllArticlesPage';
import ArticlePage from './components/ArticlePage';
import type { Product, Article } from './types';
import FadeInSection from './components/FadeInSection';
import Categories from './components/Categories';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsPage from './components/TermsPage';

type View = 'main' | 'articles' | 'articleDetail' | 'privacy' | 'terms';

// Mock data moved here to be the single source of truth
const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Organic Super Greens Powder',
    description: 'Boost your daily nutrition with this blend of organic greens, fruits, and vegetables.',
    imageUrl: 'https://images.pexels.com/photos/7615618/pexels-photo-7615618.jpeg',
    affiliateUrl: 'https://82f772mzw4560u13gjg6yqo3ob.hop.clickbank.net',
    category: 'Supplements'
  },
  {
    id: 3,
    name: 'High-Protein Meal Replacement',
    description: 'A delicious and convenient meal replacement shake packed with protein and essential nutrients.',
    imageUrl: 'https://images.pexels.com/photos/1247677/pexels-photo-1247677.jpeg',
    affiliateUrl: 'https://fbc666f464av5t7mr9nguisfqx.hop.clickbank.net',
    category: 'Nutrition'
  },
   {
    id: 4,
    name: 'Ergonomic Yoga Mat',
    description: 'An Ergonomic Yoga Mat is designed for optimal comfort, support, and alignment, featuring contoured padding and non-slip texture to enhance your practice and reduce strain on joints.',
    imageUrl: 'https://images.pexels.com/photos/3822169/pexels-photo-3822169.jpeg',
    affiliateUrl: 'https://5831czsa05d0dud9a3ms0q2wfc.hop.clickbank.net',
    category: 'Fitness Gear'
  }
];

const mockArticles: Article[] = [
  {
    id: 1,
    title: 'The Ultimate Guide to Healthy Meal Planning for Weight Loss',
    excerpt: 'Discover the secrets to effective meal planning with our comprehensive guide. Learn how to create delicious, balanced meals that support your weight loss goals and save you time and money.',
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    category: 'Healthy Recipes',
    content: [
      { type: 'paragraph', text: 'When it comes to losing weight, one of the most powerful tools you can use is meal planning. By preparing your meals in advance, you can save time, avoid unhealthy choices, and stay consistent with your goals. This guide will walk you through everything you need to know about planning healthy meals that help you lose weight and feel great.' },
      { type: 'heading', text: '1. Why Meal Planning Matters' },
      { type: 'paragraph', text: 'Healthy meal planning helps you take control of your nutrition. Instead of making quick, unhealthy food choices when you’re hungry, you already have balanced meals ready. With meal planning, you can:' },
      { type: 'list', items: [
          'Control portion sizes',
          'Avoid fast food temptations',
          'Save money by reducing food waste',
          'Maintain a calorie deficit for weight loss'
        ]
      },
      { type: 'heading', text: '2. Key Principles of a Healthy Meal Plan' },
      { type: 'paragraph', text: 'A successful meal plan isn’t about eating less — it’s about eating smart. Here’s what a balanced plan includes:' },
      { type: 'list', items: [
          'Protein: Builds muscle and keeps you full longer. (Chicken, fish, eggs, lentils, tofu)',
          'Healthy Carbs: Provide energy and fiber. (Oats, quinoa, sweet potatoes, brown rice)',
          'Good Fats: Support hormone health and brain function. (Avocados, olive oil, nuts, seeds)',
          'Vegetables: Add volume and nutrients without extra calories. (Spinach, broccoli, peppers, carrots)'
        ]
      },
      { type: 'paragraph', text: 'Try to fill half your plate with vegetables, a quarter with protein, and a quarter with healthy carbs.' },
      { type: 'heading', text: '3. Step-by-Step Guide to Meal Planning' },
      { type: 'list', items: [
          'Step 1: Set Your Goals. Determine how many calories you need daily for healthy weight loss. A small calorie deficit (around 300–500 calories less per day) is ideal.',
          'Step 2: Choose Simple Recipes. Focus on easy, nutritious recipes that you can prepare in 20–30 minutes.',
          'Step 3: Make a Grocery List. Plan your shopping around your meal plan to avoid impulse buying. Stick to whole, natural foods.',
          'Step 4: Prep Your Meals. Cook in batches — for example, grill chicken, steam veggies, and cook rice for several days at once. Store in airtight containers for quick access.',
          'Step 5: Stay Consistent. Meal planning is most effective when it becomes part of your weekly routine. Choose a “prep day,” like Sunday, to organize your week.'
        ]
      },
      { type: 'heading', text: '4. Sample One-Day Meal Plan' },
      { type: 'paragraph', text: 'Here’s a simple example for a 1,600–1,800 calorie day:' },
      { type: 'list', items: [
          'Breakfast: Oatmeal with berries and chia seeds',
          'Snack: Greek yogurt with almonds',
          'Lunch: Grilled chicken breast with quinoa and steamed broccoli',
          'Snack: Apple with peanut butter',
          'Dinner: Baked salmon with sweet potatoes and spinach'
        ]
      },
      { type: 'paragraph', text: 'This plan keeps your energy steady and supports fat loss naturally.' },
      { type: 'heading', text: '5. Common Meal Planning Mistakes' },
      { type: 'paragraph', text: 'Avoid these pitfalls:' },
      { type: 'list', items: [
          'Skipping meals — it can slow metabolism.',
          'Overeating “healthy” snacks.',
          'Not drinking enough water.',
          'Making meals too complicated (simplicity = consistency).'
        ]
      },
      { type: 'heading', text: '6. Final Thoughts' },
      { type: 'paragraph', text: 'Healthy meal planning isn’t about restriction — it’s about balance and preparation. By organizing your meals, you’ll save time, reduce stress, and stay on track toward your weight loss goals.' },
      { type: 'paragraph', text: 'Start small, stay consistent, and watch your progress grow one meal at a time.' }
    ]
  },
  {
    id: 2,
    title: '10 Science-Backed Strategies for Sustainable Weight Loss',
    excerpt: 'Unlock the secrets to long-term weight management with these 10 evidence-based strategies. From mindful eating to effective exercise, this guide provides actionable tips for a healthier you.',
    imageUrl: 'https://images.pexels.com/photos/40751/running-runner-long-distance-fitness-40751.jpeg',
    category: 'Weight Loss Tips',
    content: [
      { type: 'paragraph', text: 'Losing weight is not just about eating less — it’s about making smarter, science-supported choices that you can sustain for life. Fad diets may promise fast results, but the real secret lies in small, consistent habits backed by research.' },
      { type: 'paragraph', text: 'Here are 10 proven strategies to help you achieve long-term, healthy weight loss.' },
      { type: 'heading', text: '1. Focus on a Calorie Deficit — But Don’t Starve' },
      { type: 'paragraph', text: 'Weight loss happens when you consume fewer calories than you burn. However, drastic restriction slows metabolism and leads to rebound weight gain. Instead, aim for a moderate deficit of 300–500 calories per day. Combine it with nutrient-dense foods to stay full and energized.' },
      { type: 'heading', text: '2. Prioritize Protein at Every Meal' },
      { type: 'paragraph', text: 'Protein is essential for preserving muscle mass while losing fat. It increases satiety and boosts metabolism. Include lean sources like chicken, eggs, lentils, fish, tofu, or Greek yogurt in each meal.' },
      { type: 'heading', text: '3. Choose Whole, Unprocessed Foods' },
      { type: 'paragraph', text: 'Studies show that whole foods — vegetables, fruits, whole grains, and lean proteins — keep you full longer and stabilize blood sugar. Avoid ultra-processed snacks, sugary drinks, and fast food whenever possible.' },
      { type: 'heading', text: '4. Eat Mindfully and Slowly' },
      { type: 'paragraph', text: 'Your brain needs time to signal fullness. Eating too fast leads to overeating. Chew slowly, savor each bite, and avoid distractions like TV or your phone during meals.' },
      { type: 'heading', text: '5. Stay Hydrated' },
      { type: 'paragraph', text: 'Sometimes your body confuses thirst with hunger. Drinking water before meals helps reduce calorie intake and improves digestion. Aim for at least 2–3 liters per day, depending on your activity level.' },
      { type: 'heading', text: '6. Get Enough Sleep' },
      { type: 'paragraph', text: 'Poor sleep disrupts hunger hormones like ghrelin and leptin, making you crave more food. Try to get 7–8 hours of quality sleep each night to support fat loss and recovery.' },
      { type: 'heading', text: '7. Add Strength Training' },
      { type: 'paragraph', text: 'Building muscle increases your resting metabolic rate, meaning you burn more calories even at rest. Incorporate bodyweight exercises, resistance bands, or light weights at least 3 times per week.' },
      { type: 'heading', text: '8. Manage Stress' },
      { type: 'paragraph', text: 'Chronic stress raises cortisol levels, which promotes fat storage — especially around the belly. Use stress-reducing habits like deep breathing, meditation, yoga, or daily walks.' },
      { type: 'heading', text: '9. Track Your Progress' },
      { type: 'paragraph', text: 'Monitoring your food intake, activity, and progress helps you stay accountable. Use simple apps or a journal to record meals and workouts — small awareness leads to big change.' },
      { type: 'heading', text: '10. Be Patient and Consistent' },
      { type: 'paragraph', text: 'Sustainable weight loss is not a race. Losing 0.5 to 1 kg (1–2 lbs) per week is both safe and effective. Consistency beats intensity — focus on habits you can maintain long-term.' },
      { type: 'heading', text: 'Final Thoughts' },
      { type: 'paragraph', text: 'Science shows that the most successful weight loss plans are the simplest ones — based on balance, mindfulness, and sustainability. By following these 10 research-backed strategies, you can build a healthier lifestyle that lasts a lifetime.' }
    ]
  },
  {
    id: 3,
    title: 'Effective Home Workouts for Weight Loss (No Equipment Needed)',
    excerpt: 'Losing weight doesn’t always require an expensive gym membership or fancy equipment. With the right approach, you can achieve incredible results right from the comfort of your home. All you need is motivation, consistency, and a few square feet of space.',
    imageUrl: 'https://www.trainingmalls.com/wp-content/uploads/2018/03/TB2eNqZaLjM8KJjSZFNXXbQjFXa_1848744896.jpg',
    category: 'Exercise Routines',
    content: [
        { type: 'paragraph', text: 'Losing weight doesn’t always require an expensive gym membership or fancy equipment. With the right approach, you can achieve incredible results right from the comfort of your home. All you need is motivation, consistency, and a few square feet of space.' },
        { type: 'heading', text: '1. Why Home Workouts Work' },
        { type: 'paragraph', text: 'Home workouts are convenient, flexible, and time-saving. You can exercise whenever it fits your schedule—morning, afternoon, or evening. By staying consistent and following a routine, you can burn fat, build muscle, and boost your metabolism naturally.' },
        { type: 'heading', text: '2. Warm-Up (5 Minutes)' },
        { type: 'paragraph', text: 'Before starting, always warm up your body to prevent injury and improve performance. Try:' },
        { type: 'list', items: ['1 minute of jumping jacks', '1 minute of high knees', '1 minute of arm circles', '1 minute of leg swings', '1 minute of body twists'] },
        { type: 'paragraph', text: 'This short warm-up gets your heart rate up and prepares your muscles for action.' },
        { type: 'heading', text: '3. Full-Body Fat-Burning Routine (20–25 Minutes)' },
        { type: 'paragraph', text: 'No equipment, no excuses! Do each move for 40 seconds, rest 20 seconds, and repeat the full circuit 3 times.' },
        { type: 'list', items: ['Bodyweight Squats – Strengthen your legs and burn calories.', 'Push-Ups – Build your chest, arms, and core.', 'Mountain Climbers – Great for cardio and core activation.', 'Plank to Shoulder Tap – Improves balance and tightens the midsection.', 'Jump Squats – Increases heart rate and burns fat quickly.', 'Lunges – Tones thighs and glutes.', 'Plank Hold – Strengthens your entire core.'] },
        { type: 'heading', text: '4. Cool Down (5 Minutes)' },
        { type: 'paragraph', text: 'Finish your workout with stretching to relax your muscles and enhance flexibility. Focus on deep breathing, hamstring stretches, and shoulder rolls.' },
        { type: 'heading', text: '5. Tips for Better Results' },
        { type: 'list', items: ['Stay consistent—at least 4 to 5 sessions per week.', 'Eat a balanced diet with enough protein and vegetables.', 'Get 7–8 hours of sleep daily.', 'Stay hydrated before and after workouts.'] },
        { type: 'heading', text: '6. The Bottom Line' },
        { type: 'paragraph', text: 'You don’t need a gym to transform your body. With discipline and dedication, home workouts can help you burn fat, build strength, and improve overall health. Start today—no excuses, just results.' }
    ]
  },
  {
    id: 4,
    title: 'Hydration: The Overlooked Key to Weight Loss Success',
    excerpt: 'Staying hydrated is one of the simplest yet most effective strategies for weight loss. Learn how drinking enough water can boost your metabolism, curb your appetite, and improve your overall health.',
    imageUrl: 'https://cdn.betterme.world/articles/wp-content/uploads/2023/06/shutterstock_685389634-scaled.jpg',
    category: 'Nutrition Guides',
    content: [
      { type: 'paragraph', text: 'When it comes to weight loss, we often focus on diet and exercise. But there’s a third, equally crucial element that’s frequently overlooked: hydration. Drinking enough water is a simple, powerful habit that can significantly accelerate your weight loss results and improve your overall health.' },
      { type: 'heading', text: '1. How Water Boosts Your Metabolism' },
      { type: 'paragraph', text: 'Did you know that drinking water can actually increase the number of calories you burn? This process is known as water-induced thermogenesis. Studies have shown that drinking about 500 ml (or 17 oz) of water can temporarily boost your metabolic rate by up to 30%. By drinking water consistently throughout the day, you keep your metabolism running efficiently.' },
      { type: 'heading', text: '2. A Natural Appetite Suppressant' },
      { type: 'paragraph', text: 'It’s common to mistake thirst for hunger. Before reaching for a snack, try drinking a large glass of water and waiting 15–20 minutes. You might find your "hunger" pangs disappear. Drinking water before meals has also been shown to help you feel fuller, leading you to consume fewer calories naturally.' },
      { type: 'list', items: [
          'Drink a glass of water 30 minutes before each meal.',
          'Choose water over sugary drinks like soda or juice.',
          'Carry a reusable water bottle as a constant reminder.'
        ]
      },
      { type: 'heading', text: '3. Enhances Exercise Performance' },
      { type: 'paragraph', text: 'Proper hydration is essential for peak physical performance. Dehydration can lead to reduced endurance, increased fatigue, and lower motivation. When you’re well-hydrated, your muscles and joints work better, allowing you to work out harder and longer, which in turn burns more calories.' },
      { type: 'heading', text: '4. How Much Water Should You Drink?' },
      { type: 'paragraph', text: 'The old "eight glasses a day" rule is a good starting point, but your individual needs may vary based on factors like age, activity level, and climate. A general guideline for weight loss is to drink about half your body weight in ounces of water per day. For example, if you weigh 150 pounds, aim for 75 ounces of water.' },
      { type: 'paragraph', text: 'Listen to your body. If your urine is a pale, straw-like color, you’re likely well-hydrated. If it’s dark, it’s time to drink up.' },
      { type: 'heading', text: '5. Tips for Staying Hydrated' },
       { type: 'list', items: [
          'Start your day with a glass of water.',
          'Set reminders on your phone or use a tracking app.',
          'Infuse your water with fruits like lemon, cucumber, or berries for flavor.',
          'Eat water-rich foods like watermelon, strawberries, and celery.'
        ]
      },
      { type: 'heading', text: 'The Takeaway' },
      { type: 'paragraph', text: 'Hydration is not a magic bullet for weight loss, but it is a foundational piece of the puzzle. By making water your primary beverage, you support your metabolism, control your appetite, and improve your physical performance. It’s a simple change that delivers powerful results.' }
    ]
  },
  {
    id: 5,
    title: 'Mindset Matters: Psychological Strategies for Lasting Weight Loss',
    excerpt: 'Unlock the power of your mind to achieve sustainable weight loss. This guide explores key psychological strategies like setting realistic goals, overcoming self-sabotage, and cultivating a growth mindset for long-term success.',
    imageUrl: 'https://t3.ftcdn.net/jpg/02/54/84/84/360_F_254848405_wJbwWN2VpHG7cANwIpREsYDW1cmo69Lt.jpg',
    category: 'Mindset & Motivation',
    content: [
      { type: 'paragraph', text: 'True, lasting weight loss is more of a mental challenge than a physical one. While diet and exercise are the tools, your mindset is the foundation upon which success is built. Without the right psychological approach, even the best plans can fail. This guide will explore powerful mental strategies to help you build a resilient, positive mindset for long-term success.' },
      { type: 'heading', text: '1. Shift from a "Diet" to a "Lifestyle" Mindset' },
      { type: 'paragraph', text: 'The word "diet" often implies a temporary, restrictive period that you must endure. This mindset sets you up for failure. Instead, focus on building a sustainable lifestyle. Think of it as a series of small, positive changes you are making for your long-term health, not a short-term punishment.' },
      { type: 'heading', text: '2. Set SMART Goals' },
      { type: 'paragraph', text: 'Vague goals like "lose weight" are hard to act on. Use the SMART criteria to create clear, effective objectives:' },
      { type: 'list', items: [
          'Specific: "I will walk for 30 minutes, 5 days a week."',
          'Measurable: "I will track my walks using an app."',
          'Achievable: "I will start with 15-minute walks and gradually increase the duration."',
          'Relevant: "This will improve my cardiovascular health and contribute to my calorie deficit."',
          'Time-bound: "I will stick to this plan for the next 4 weeks and then reassess."'
        ]
      },
      { type: 'heading', text: '3. Practice Mindful Eating' },
      { type: 'paragraph', text: 'Mindful eating is the practice of paying full attention to the experience of eating and drinking, both inside and outside the body. It involves eating slowly, without distraction, and listening to your body’s hunger and fullness cues. This helps you recognize true hunger, enjoy your food more, and prevent overeating.' },
      { type: 'heading', text: '4. Overcome All-or-Nothing Thinking' },
      { type: 'paragraph', text: 'A common pitfall is the "all-or-nothing" mindset. You eat one cookie and think, "Well, I’ve ruined my diet for the day, so I might as well eat the whole box." This is a destructive thought pattern. Instead, recognize that one off-plan meal or snack does not derail your progress. Acknowledge it and get right back on track with your next healthy choice.' },
      { type: 'heading', text: '5. Cultivate Self-Compassion' },
      { type: 'paragraph', text: 'Your inner voice has a powerful impact on your actions. Instead of criticizing yourself for slip-ups, practice self-compassion. Treat yourself with the same kindness and understanding you would offer a friend. Research shows that self-compassion is a far more effective motivator than self-criticism.' },
      { type: 'heading', text: '6. Visualize Your Success' },
      { type: 'paragraph', text: 'Take a few minutes each day to visualize yourself achieving your goals. Imagine how you will feel—more energetic, confident, and healthy. This mental rehearsal strengthens your motivation and makes it easier to stick to your plan when challenges arise.' },
      { type: 'heading', text: 'The Final Word' },
      { type: 'paragraph', text: 'Building a healthier body starts with building a healthier mind. By focusing on these psychological strategies, you can move beyond the cycle of yo-yo dieting and create a positive relationship with food, exercise, and yourself. This is the true key to lasting weight loss.' }
    ]
  },
  {
    id: 6,
    title: 'How to Lose Belly Fat: What Science Really Says',
    excerpt: 'Tired of myths about losing belly fat? This guide cuts through the noise and provides science-backed, actionable strategies for reducing visceral fat and improving your overall health.',
    imageUrl: 'https://images.pexels.com/photos/4397833/pexels-photo-4397833.jpeg',
    category: 'Weight Loss Tips',
    content: [
      { type: 'paragraph', text: 'Belly fat is more than just a cosmetic concern—it’s a key indicator of your health. Specifically, the deep-lying visceral fat surrounding your organs poses significant health risks. While countless products and "quick fixes" promise a flat stomach overnight, science tells a different story. The real path to losing belly fat is through a consistent, evidence-based approach.' },
      { type: 'heading', text: '1. Myth: You Can\'t Spot-Reduce Fat' },
      { type: 'paragraph', text: 'Let’s get this out of the way first: doing hundreds of crunches will strengthen your abdominal muscles, but it won’t burn the fat covering them. The body loses fat systemically, meaning you can’t choose where it comes from. The key is to focus on overall fat loss, and your belly will shrink as a result.' },
      { type: 'heading', text: '2. Eat More Soluble Fiber' },
      { type: 'paragraph', text: 'Soluble fiber absorbs water and forms a gel that helps slow down food as it passes through your digestive system. This makes you feel fuller for longer, so you naturally eat less. Studies show a strong link between higher soluble fiber intake and a reduction in belly fat.' },
      { type: 'list', items: ['Great sources include: Oats, avocados, legumes, Brussels sprouts, and flaxseeds.'] },
      { type: 'heading', text: '3. Prioritize Protein' },
      { type: 'paragraph', text: 'Protein is a powerhouse for fat loss. It boosts your metabolism, reduces cravings, and helps you preserve muscle mass while losing weight. Aim to include a good source of protein in every meal.' },
      { type: 'heading', text: '4. Cut Down on Sugary Drinks and Refined Carbs' },
      { type: 'paragraph', text: 'Liquid calories from sugary sodas, juices, and sweetened coffees are a primary driver of visceral fat gain. Similarly, refined carbohydrates (like white bread, pasta, and pastries) can lead to spikes in blood sugar and increased fat storage around the abdomen. Opt for water and whole grains instead.' },
      { type: 'heading', text: '5. Incorporate Both Cardio and Strength Training' },
      { type: 'paragraph', text: 'Aerobic exercise (cardio) like running, swimming, or cycling is highly effective for burning calories and reducing overall fat. However, combining it with strength training is even better. Lifting weights or doing bodyweight exercises builds muscle, which increases your resting metabolic rate, helping you burn more fat—including belly fat—around the clock.' },
      { type: 'heading', text: '6. Manage Stress and Prioritize Sleep' },
      { type: 'paragraph', text: 'Chronic stress leads to high levels of the hormone cortisol, which is directly linked to increased appetite and belly fat storage. Likewise, poor sleep disrupts hunger-regulating hormones. Aim for 7-8 hours of quality sleep per night and find healthy ways to manage stress, such as meditation, yoga, or spending time in nature.' },
      { type: 'heading', text: 'The Bottom Line' },
      { type: 'paragraph', text: 'There are no shortcuts to losing belly fat. It requires a holistic approach that combines a nutritious diet, regular exercise, and healthy lifestyle habits. Be patient and consistent, and you’ll achieve sustainable results that benefit your entire body.' }
    ]
  }
];


const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<View>('main');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const lowercasedQuery = searchQuery.toLowerCase();

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(lowercasedQuery) ||
    product.description.toLowerCase().includes(lowercasedQuery)
  );
  
  const filteredArticles = mockArticles.filter(article =>
    article.title.toLowerCase().includes(lowercasedQuery) ||
    article.excerpt.toLowerCase().includes(lowercasedQuery)
  );
  
  const handleNavigate = (targetView: 'main' | 'articles') => {
      setView(targetView);
      window.scrollTo(0, 0);
  };

  const handleNavigateToPrivacy = () => {
    setView('privacy');
    window.scrollTo(0, 0);
  }
  
  const handleNavigateToTerms = () => {
    setView('terms');
    window.scrollTo(0, 0);
  }

  const handleSelectArticle = (article: Article) => {
      setSelectedArticle(article);
      setView('articleDetail');
      window.scrollTo(0, 0);
  };

  const handleCategorySelect = (category: string) => {
    setView('articles');
    setTimeout(() => {
      const categoryId = category.toLowerCase()
        .replace(/\s&\s/g, '-')
        .replace(/\s/g, '-');
      const element = document.getElementById(categoryId);
      if (element) {
        const headerOffset = 80; // height of sticky header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
      
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
      }
    }, 100);
  };

  const renderContent = () => {
    switch(view) {
      case 'main':
        return (
          <main>
            <Hero />
            <FadeInSection>
              <FeaturedProducts products={filteredProducts} />
            </FadeInSection>
            <FadeInSection>
              <About />
            </FadeInSection>
            <FadeInSection>
              <Categories onCategorySelect={handleCategorySelect} />
            </FadeInSection>
            <FadeInSection>
              <ArticlePreview articles={filteredArticles} onViewAllClick={() => handleNavigate('articles')} onArticleSelect={handleSelectArticle} />
            </FadeInSection>
            <FadeInSection>
              <FAQ />
            </FadeInSection>
          </main>
        );
      case 'articles':
        return <AllArticlesPage articles={mockArticles} onBack={() => handleNavigate('main')} onArticleSelect={handleSelectArticle} />;
      case 'articleDetail':
        return selectedArticle ? <ArticlePage article={selectedArticle} onBack={() => handleNavigate('articles')} /> : null;
      case 'privacy':
        return <PrivacyPolicyPage onBack={() => handleNavigate('main')} />;
      case 'terms':
        return <TermsPage onBack={() => handleNavigate('main')} />;
      default:
        return null;
    }
  }


  return (
    <div className="bg-wellness-cream text-wellness-charcoal">
      <Header 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery} 
        onNavigate={handleNavigate}
      />
      {renderContent()}
      <FadeInSection>
        <Footer onNavigate={() => handleNavigate('main')} onNavigatePrivacy={handleNavigateToPrivacy} onNavigateTerms={handleNavigateToTerms} />
      </FadeInSection>
      <AIHealthAssistant />
    </div>
  );
};

export default App;
