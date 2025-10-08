import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-wellness-cream">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <img src="https://mir-s3-cdn-cf.behance.net/project_modules/1400/c44ab431288385.564a30e195bb0.jpg" alt="A woman smiling in a kitchen surrounded by fresh, healthy vegetables, representing a positive approach to nutrition." className="rounded-2xl shadow-xl object-cover w-full h-full" />
          </div>
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl font-bold text-wellness-charcoal mb-4">Our Approach</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              At SlimPath, we're dedicated to guiding you on a sustainable wellness journey. We skip the fads and focus on what truly works: science-backed advice, lasting habits, and curated tools that empower you. We're your trustworthy partner in health, committed to providing clear, motivational, and accessible support every step of the way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;