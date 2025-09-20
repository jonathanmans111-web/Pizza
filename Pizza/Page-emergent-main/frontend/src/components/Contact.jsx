import React from 'react';
import { MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { restaurantData } from '../data/mock';

const Contact = () => {
  const daysInGerman = {
    monday: 'Montag',
    tuesday: 'Dienstag', 
    wednesday: 'Mittwoch',
    thursday: 'Donnerstag',
    friday: 'Freitag',
    saturday: 'Samstag',
    sunday: 'Sonntag'
  };

  // Get current day of the week
  const getCurrentDay = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = new Date().getDay();
    return days[today];
  };

  const currentDay = getCurrentDay();

  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Address Section */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-6 h-6 text-gray-700 mr-3" />
              <h2 className="text-2xl md:text-3xl font-light text-gray-900">
                {restaurantData.address}
              </h2>
            </div>
            
            {/* Google Maps Link */}
            <a
              href="https://maps.app.goo.gl/9NapAwrdZpdN5b2g8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg text-blue-600 hover:text-blue-700 transition-colors duration-200 underline"
            >
              Auf Google Maps öffnen
            </a>
          </div>

          {/* Opening Hours */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <h3 className="flex items-center justify-center text-2xl font-light text-gray-900 mb-6">
                <Clock className="w-6 h-6 mr-3" />
                Öffnungszeiten
              </h3>
            </div>
            
            {/* Horizontal Days Layout */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {Object.entries(restaurantData.hours).map(([day, hours]) => (
                <div key={day} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="font-medium text-gray-900 mb-2 text-sm uppercase tracking-wide">
                    {daysInGerman[day]}
                  </div>
                  <div className="text-gray-700 text-sm space-y-1">
                    <div>{hours.lunch}</div>
                    <div>{hours.dinner}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;