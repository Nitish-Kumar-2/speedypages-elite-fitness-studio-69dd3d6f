import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TeamList from "@/components/TeamList";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Meet Our Trainers - Elite Fitness Studio - Elite Fitness Studio",
  description: "Discover our team of expert trainers dedicated to helping you achieve your fitness goals."
};

export default function TrainersPage() {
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
    'primaryCta': 'Book a Session',
    'secondaryCta': 'Learn About Our Trainers',
    'title': 'Meet Our Expert Trainers',
    'tagline': 'Our team of certified personal trainers is dedicated to helping you achieve your fitness goals with personalized attention and motivation.'
};
  const teamlistProps = {
    'title': 'Meet Our Team',
    'members': [
        {
            'name': 'John Doe',
            'specialty': 'Head Trainer',
            'experience': '10 years',
            'icon': 'Users'
        },
        {
            'name': 'Jane Smith',
            'specialty': 'Nutritionist',
            'experience': '5 years',
            'icon': 'Star'
        },
        {
            'name': 'Emily Johnson',
            'specialty': 'Yoga Instructor',
            'experience': '7 years',
            'icon': 'Trophy'
        },
        {
            'name': 'Michael Brown',
            'specialty': 'Strength Coach',
            'experience': '8 years',
            'icon': 'Users'
        },
        {
            'name': 'Sarah Wilson',
            'specialty': 'Group Fitness Leader',
            'experience': '6 years',
            'icon': 'Star'
        }
    ]
};
  const testimonialsProps = {
    'title': 'What Our Clients Say',
    'testimonials': [
        {
            'name': 'Mark Lee',
            'role': 'Entrepreneur',
            'feedback': 'Emily's expertise in strength training has made all the difference in my fitness journey.',
            'rating': 5
        },
        {
            'name': 'Lisa Wong',
            'role': 'Teacher',
            'feedback': 'Michael's yoga classes helped me relieve stress and improve flexibility!',
            'rating': 5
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
      <TeamList {...teamlistProps} />
      <Testimonials {...testimonialsProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}