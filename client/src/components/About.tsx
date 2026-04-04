import { Card, CardContent } from '@/components/ui/card';
import { Globe, GraduationCap, BadgeIndianRupee, Flag } from 'lucide-react';

export default function About() {
  const capabilities = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global R&D Partnership',
      description: 'Proprietary technology for world-class EPE in India',
      id: 'global-rd'
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'IIT Delhi Engineering',
      description: 'Stop rejecting your PV modules due to encapsulant defects',
      id: 'iit-delhi'
    },
    {
      icon: <BadgeIndianRupee className="w-8 h-8" />,
      title: 'Best Price Guarantee',
      description: 'Domestic reliability at most competitive rates',
      id: 'best-price'
    },
    {
      icon: <Flag className="w-8 h-8" />,
      title: 'Made In India',
      description: 'Avoid paying anti-dumping duty on imports',
      id: 'made-in-india'
    }
  ];

  return (
    <section id="about" className="py-16 bg-muted/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            data-testid="about-title"
          >
            Secure Your Supply
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed"
            data-testid="about-description"
          >
            At Nayurja, our first phase of 3 GW capacity for EPE is close to booked out due to high demand. We are expanding to 10 GW capacity in our second phase. For a limited time only, we are offering strategic partners a booking of dedicated encapsulant lines for 1 GW or more, exclusively for your demand. Secure your supply chain today for consistent inventory and fixed encapsulant rates.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((capability) => (
            <Card 
              key={capability.id}
              className="text-center hover-elevate transition-all duration-300"
              data-testid={`capability-card-${capability.id}`}
            >
              <CardContent className="p-6">
                <div 
                  className="text-primary mb-4 flex justify-center"
                  data-testid={`capability-icon-${capability.id}`}
                >
                  {capability.icon}
                </div>
                <h3 
                  className="text-lg font-semibold mb-2"
                  data-testid={`capability-title-${capability.id}`}
                >
                  {capability.title}
                </h3>
                <p 
                  className="text-sm text-muted-foreground"
                  data-testid={`capability-description-${capability.id}`}
                >
                  {capability.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}