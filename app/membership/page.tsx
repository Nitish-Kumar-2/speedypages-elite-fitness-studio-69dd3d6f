import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Benefits from "@/components/Benefits";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Membership Plans - Elite Fitness Studio - Elite Fitness Studio",
  description: "Explore our membership options and find the right plan for your fitness goals."
};

export default function MembershipPage() {
  const headerProps = {
    'logo': 'Elite Fitness Studio',
    'navigation': [
        {
            'label': 'Home',
            'path': '/'
        },
        {
            'label': 'Trainers',
            'path': '/trainers'
        },
        {
            'label': 'Membership',
            'path': '/membership'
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
    'primaryCta': 'Join Now',
    'secondaryCta': 'View Membership Options',
    'title': 'Join Our Fitness Family',
    'tagline': 'Experience exclusive benefits and support through our membership programs designed for health-conscious individuals.'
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
  const benefitsProps = {
    'title': 'Why Choose Elite Fitness Studio',
    'benefits': [
        {
            'icon': 'Coffee',
            'title': 'Personal Training',
            'description': 'Our certified trainers provide personalized workout plans tailored to your fitness goals.'
        },
        {
            'icon': 'Users',
            'title': 'Group Classes',
            'description': 'Join our dynamic group classes designed to motivate and inspire you while building community.'
        },
        {
            'icon': 'Star',
            'title': 'Wellness Programs',
            'description': 'Comprehensive wellness programs that include nutrition advice, mental health support, and lifestyle coaching.'
        },
        {
            'icon': 'Coffee',
            'title': 'Flexible Scheduling',
            'description': 'We offer flexible class schedules to fit your busy lifestyle, making fitness accessible to everyone.'
        },
        {
            'icon': 'Users',
            'title': 'Community Support',
            'description': 'Become part of a supportive community that encourages and empowers each other to achieve their goals.'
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
    'copyright': '© 2026 Elite Fitness Studio. All rights reserved',
    'links': [
        {
            'label': 'Privacy',
            'path': '/privacy'
        },
        {
            'label': 'Terms',
            'path': '/terms'
        }
    ]
};

  return (
    <main className="min-h-screen">
      <Header {...headerProps} />
      <Hero {...heroProps} />
      <Services {...servicesProps} />
      <Benefits {...benefitsProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}