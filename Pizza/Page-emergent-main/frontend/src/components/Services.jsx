import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { restaurantData } from '../data/mock';

const Services = () => {
  const handleAction = (action) => {
    switch (action) {
      case 'reservation':
        console.log('Opening reservation system...');
        // Mock reservation action
        alert('Reservation system opened! (This is a mock action)');
        break;
      case 'privatization':
        console.log('Opening privatization inquiry...');
        alert('Privatization inquiry form opened! (This is a mock action)');
        break;
      case 'order':
        console.log('Opening Click & Collect ordering...');
        alert('Click & Collect ordering system opened! (This is a mock action)');
        break;
      case 'gift':
        console.log('Opening gift voucher purchase...');
        alert('Gift voucher purchase opened! (This is a mock action)');
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-6 text-gray-900">
            Reservierungen, Privatveranstaltungen
          </h2>
          <h3 className="text-3xl md:text-4xl font-light text-gray-900">
            und alles Weitere
          </h3>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {restaurantData.services.map((service, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-light text-gray-900">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <CardDescription className="text-lg leading-relaxed text-gray-700">
                  {service.description}
                </CardDescription>
                
                <Button
                  onClick={() => handleAction(service.buttonAction)}
                  className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-lg font-medium transition-colors duration-200"
                >
                  {service.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;