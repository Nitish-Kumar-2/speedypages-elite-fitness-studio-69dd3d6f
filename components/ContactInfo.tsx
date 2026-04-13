import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

interface ContactInfoProps {
  siteName: string;
  tagline: string;
  contactDetails: Array<{ icon: string; title: string; description: string; }>; 
}

const iconMap: Record<string, React.ElementType> = {
  'Phone': Phone,
  'Mail': Mail,
  'MapPin': MapPin,
};

const ContactInfo = (props: ContactInfoProps) => {
  const contactDetails = props.contactDetails || [];
  const siteName = props.siteName || 'Elite Fitness Studio';
  const tagline = props.tagline || 'Transform Your Body, Elevate Your Life';

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">{siteName}</h2>
      <p className="text-lg text-gray-700 mb-8">{tagline}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {contactDetails.map((detail, idx) => {
          const IconComponent = iconMap[detail.icon] || Phone;
          return (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6">
              <IconComponent className="w-6 h-6 text-primary mb-3" aria-hidden="true" />
              <h3 className="text-xl font-semibold text-gray-800">{detail.title}</h3>
              <p className="text-gray-600">{detail.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ContactInfo;