import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Us - Elite Fitness Studio - Elite Fitness Studio",
  description: "Reach out to us for inquiries about our fitness programs and services."
};

export default function ContactPage() {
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
    'primaryCta': 'Contact Us',
    'secondaryCta': 'Visit Us',
    'title': 'Get in Touch',
    'tagline': 'Have questions? We're here to help you with anything you need about our fitness programs and services.'
};
  const contactformProps = {
    'title': 'Get in Touch with Elite Fitness Studio',
    'subtitle': 'We are here to help you on your fitness journey. Reach out to us!'
};
  const contactinfoProps = {
    'siteName': 'Elite Fitness Studio',
    'tagline': 'Transform Your Body, Elevate Your Life',
    'contactDetails': [
        {
            'icon': 'Phone',
            'title': 'Call Us',
            'description': 'Reach us at (123) 456-7890 for any inquiries.'
        },
        {
            'icon': 'Mail',
            'title': 'Email Us',
            'description': 'Send your questions to support@elitefitness.com.'
        },
        {
            'icon': 'MapPin',
            'title': 'Visit Us',
            'description': '123 Fitness St, Wellness City, CA 90210.'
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
      <ContactForm {...contactformProps} />
      <ContactInfo {...contactinfoProps} />
      <CTA {...ctaProps} />
      <Footer {...footerProps} />
    </main>
  );
}