import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, ClipboardList } from 'lucide-react';
const encapsulantsImage = 'https://tiimg.tistatic.com/fp/1/001/820/solar-eva-film-for-solar-module-encapsulation-470.jpg';
const junctionBoxImage = 'https://mjkpower.com/wp-content/uploads/2023/12/What-is-the-function-of-the-solar-panel-junction-box.jpg';
const bessImage = 'https://cdn.prod.website-files.com/62c5fb013e3247785dec969f/67597865725fc2aaacefbdf6_65967b4ff0bc42a86ef8c43c_BESS%2520availability%252C%2520performance%252C%2520safety.webp';

export default function Products() {

  const products = [
    {
      id: 'solar-encapsulants',
      title: 'Solar Encapsulants',
      subtitle: 'EPE Co-Extrusion, Pure POE, Transparent EVA, White EVA',
      description: '',
      image: encapsulantsImage,
      features: [
        'Width: up to 1.3 m',
        'Thickness: 380 to 600 GSM',
        'Availability: for both G2G & G2B modules',
        'Highest benchmarks: of UL & IEC61215'
      ],
      ctaText: 'Download Datasheet',
      ctaIcon: <Download className="w-4 h-4" />
    },
    /* HIDDEN - Junction Boxes (uncomment to show)
    {
      id: 'solar-junction-boxes',
      title: 'Junction Boxes',
      subtitle: 'SKUs: Solar Connectors; Non Potted, Pre Potted, Fully Potted Junctions',
      description: '',
      image: junctionBoxImage,
      features: [
        'Extreme temperature resistance',
        'IP68-rated waterproof and dustproof',
        'Highest quality standards'
      ],
      ctaText: 'Request Catalogue',
      ctaIcon: <FileText className="w-4 h-4" />
    },
    */
    /* HIDDEN - BESS (uncomment to show)
    {
      id: 'battery-storage',
      title: 'Battery Energy Storage (BESS)',
      subtitle: 'Capacity: 100 Ah to 400 Ah',
      description: '',
      image: bessImage,
      features: [
        'Upto 10 years warranty supported by our service team across India and the world',
        'Containerized and optimized for export portability'
      ],
      ctaText: 'Get a Proposal',
      ctaIcon: <ClipboardList className="w-4 h-4" />
    },
    */
  ];


  return (
    <section id="products" className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            data-testid="products-title"
          >
            Range of Zero-Defect Products
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
            data-testid="products-description"
          >
            Global technology partnership to bring unmatched EPE quality to India. High-performance encapsulants engineered by IIT Delhi. Trusted reliability & competitive prices with no import duty.
          </p>
        </div>

        <div className="flex justify-center">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="overflow-hidden hover-elevate transition-all duration-300 max-w-md"
              data-testid={`product-card-${product.id}`}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  data-testid={`product-image-${product.id}`}
                />
              </div>
              
              <CardHeader>
                <CardTitle 
                  className="text-xl font-semibold"
                  data-testid={`product-title-${product.id}`}
                >
                  {product.title}
                </CardTitle>
                <CardDescription data-testid={`product-subtitle-${product.id}`}>
                  {product.subtitle}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <p 
                  className="text-muted-foreground mb-4"
                  data-testid={`product-description-${product.id}`}
                >
                  {product.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div data-testid={`product-features-${product.id}`}>
                    {product.features.map((feature, index) => (
                      <div 
                        key={index} 
                        className="flex items-start space-x-2 text-sm"
                        data-testid={`product-feature-${product.id}-${index}`}
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button 
                  className="w-full bg-gradient-to-r from-primary to-chart-2"
                  onClick={() => {
                    const element = document.querySelector('#contact');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  data-testid={`product-cta-${product.id}`}
                >
                  {product.ctaIcon}
                  {product.ctaText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}