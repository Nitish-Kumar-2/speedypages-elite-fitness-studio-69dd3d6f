import React from 'react';
import { Users, Coffee, Star } from 'lucide-react';

interface HeaderProps {
  logo: string;
  navigation: Array<{ label: string; path: string; }>; 
}

const Header = (props: HeaderProps) => {
  const navigationItems = props.navigation || [];
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="flex items-center">
          <img src={props.logo} alt="Elite Fitness Studio Logo" className="h-10" />
        </div>
        <nav className="space-x-4">
          {navigationItems.map((item, index) => (
            <a key={index} href={item.path} className="text-primary hover:text-primary-dark transition-colors">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;