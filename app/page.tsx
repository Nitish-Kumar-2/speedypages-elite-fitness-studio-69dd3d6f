import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const headerProps = {
    'logo': 'https://example.com/logo.png',
    'navigation': [
        {
            'label': 'Home',
            'path': '/'
        },
        {
            'label': 'About Us',
            'path': '/about'
        },
        {
            'label': 'Services',
            'path': '/services'
        },
        {
            'label': 'Testimonials',
            'path': '/testimonials'
        },
        {
            'label': 'Contact',
            'path': '/contact'
        }
    ]
};
  const heroProps = {
    'headline': 'Unleash Your Potential with Elite Fitness',
    'subheadline': 'Discover amazing features and services',
    'primaryCta': 'Get Started',
    'secondaryCta': 'Learn More',
    'title': 'Unleash Your Potential with Elite Fitness',
    'tagline': 'Join our community of health-conscious professionals dedicated to achieving their fitness goals through personalized training and innovative programs.'
};
  const featuresProps = {
    'title': 'Why Choose Elite Fitness Studio',
    'subtitle': 'Experience unmatched fitness solutions tailored to your unique needs.',
    'features': [
        {
            'icon': 'Users',
            'title': 'Expert Coaching',
            'description': 'Train with certified professionals who guide you every step of the way.'
        },
        {
            'icon': 'Target',
            'title': 'Tailored Programs',
            'description': 'Custom fitness plans designed specifically for your goals and lifestyle.'
        },
        {
            'icon': 'Zap',
            'title': 'Innovative Classes',
            'description': 'Enjoy a variety of group classes that keep your workouts exciting and effective.'
        }
    ]
};
  const statsProps = {
    'title': 'Our Impact',
    'stats': [
        {
            'number': '1000+',
            'label': 'Clients Transformed',
            'icon': 'Users'
        },
        {
            'number': '98%',
            'label': 'Customer Satisfaction',
            'icon': 'Star'
        },
        {
            'number': '5+',
            'label': 'Years of Excellence',
            'icon': 'Trophy'
        }
    ]
};
  const testimonialsProps = {
    'title': 'What Our Clients Say',
    'testimonials': [
        {
            'name': 'John Doe',
            'role': 'Marketing Manager',
            'feedback': 'Elite Fitness has changed my life! The trainers truly care and the community is amazing.',
            'rating': 5
        },
        {
            'name': 'Jane Smith',
            'role': 'Financial Analyst',
            'feedback': 'I've achieved more than I ever thought possible. Highly recommend!',
            'rating': 5
        }
    ]
};
  const servicesProps = {
    'title': 'Our Services',
    'subtitle': 'Explore our range of fitness offerings',
    'services': [
        {
            'icon': 'Dumbbell',
            'title': 'Personal Training',
            'description': 'One-on-one customized workout plans tailored to your goals.',
            'price': '$75/session'
        },
        {
            'icon': 'Users',
            'title': 'Group Classes',
            'description': 'Engaging group sessions including HIIT, yoga, and strength training.',
            'price': '$25/class'
        },
        {
            'icon': 'Heart',
            'title': 'Nutrition Coaching',
            'description': 'Personalized meal plans and dietary guidance from certified nutritionists.',
            'price': '$150/month'
        },
        {
            'icon': 'Users',
            'title': 'Wellness Programs',
            'description': 'Holistic wellness programs focusing on mental and physical health.',
            'price': '$100/month'
        },
        {
            'icon': 'Dumbbell',
            'title': 'Fitness Assessments',
            'description': 'Comprehensive fitness assessments to track your progress.',
            'price': '$50/session'
        }
    ]
};
  const ctaProps = {
    'title': 'Join Us Today!',
    'description': 'Experience a transformation like never before with our expert trainers and comprehensive programs.',
    'primaryButton': 'Get Started',
    'secondaryButton': 'Learn More'
};
  const footerProps = {
    'companyName': 'Elite Fitness Studio',
    'copyright': '© 2023 Elite Fitness Studio. All rights reserved.',
    'links': [
        {
            'label': 'Home',
            'path': '/'
        },
        {
            'label': 'About Us',
            'path': '/about'
        },
        {
            'label': 'Services',
            'path': '/services'
        },
        {
            'label': 'Contact',
            'path': '/contact'
        },
        {
            'label': 'Privacy Policy',
            'path': '/privacy'
        }
    ]
};

  return (
    <main className="min-h-screen">
      <Header {...headerProps} />
      <Hero {...heroProps} />
      <Features {...featuresProps} />
      <Stats {...statsProps} />
      <Testimonials {...testimonialsProps} />
      <Services {...servicesProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}