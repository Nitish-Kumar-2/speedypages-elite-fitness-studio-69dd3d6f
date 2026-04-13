import React from 'react';
import { Coffee, Users, Star } from 'lucide-react';

interface HeroProps {
  title: string;
  tagline: string;
  primaryCta?: string;
  secondaryCta?: string;
}

const Hero = (props: HeroProps) => {
  const title = props.title || 'Welcome to Elite Fitness Studio';
  const tagline = props.tagline || 'Transform Your Body, Elevate Your Life';
  const primaryCta = props.primaryCta || 'Join Now';
  const secondaryCta = props.secondaryCta || 'Learn More';

  return (
    <section className="bg-gradient-to-br from-green-500 to-green-700 text-white py-12 px-4 md:py-16">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4" aria-label="Hero Title">{title}</h1>
        <p className="text-xl mb-8" aria-label="Hero Tagline">{tagline}</p>
        <div className="flex justify-center space-x-4">
          <button className="px-6 py-3 bg-white text-green-700 rounded-lg hover:bg-gray-200 transition-colors" aria-label="Primary Call to Action">{primaryCta}</button>
          <button className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-green-700 transition-colors" aria-label="Secondary Call to Action">{secondaryCta}</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;