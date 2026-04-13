import React from 'react';
import { Users, Star, Heart } from 'lucide-react';

interface CTAProps {
  title: string;
  description: string;
  primaryButton: string;
  secondaryButton?: string;
}

const CTA = (props: CTAProps) => {
  const title = props.title || 'Join Us Today!';
  const description = props.description || 'Experience a transformation like never before with our expert trainers and comprehensive programs.';
  const primaryButton = props.primaryButton || 'Get Started';
  const secondaryButton = props.secondaryButton || 'Learn More';

  return (
    <section className="py-12 px-4 md:py-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
        <p className="text-lg text-gray-700 mb-8">{description}</p>
        <div className="flex justify-center space-x-4">
          <a href="/get-started" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">{primaryButton}</a>
          <a href="/learn-more" className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors">{secondaryButton}</a>
        </div>
      </div>
    </section>
  );
};

export default CTA;