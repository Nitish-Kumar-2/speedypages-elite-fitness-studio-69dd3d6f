'use client';
import React from 'react';
import { Mail, CheckCircle, Star } from 'lucide-react';

interface NewsletterProps {
  title: string;
  description: string;
  buttonText: string;
}

const Newsletter = (props: NewsletterProps) => {
  const title = props.title || 'Stay Updated!';
  const description = props.description || 'Subscribe to our newsletter for the latest fitness tips and exclusive offers.';
  const buttonText = props.buttonText || 'Subscribe';

  return (
    <section className="py-12 px-4 md:py-16 bg-white rounded-lg shadow-md max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-lg text-gray-700 mb-6">{description}</p>
      <form className="flex flex-col md:flex-row">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Email address"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          {buttonText}
        </button>
      </form>
      <div className="mt-6 flex items-center">
        <CheckCircle className="w-6 h-6 text-primary mr-2" />
        <span className="text-gray-600">Join our community of fitness enthusiasts!</span>
      </div>
    </section>
  );
};

export default Newsletter;