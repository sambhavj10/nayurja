import { Button } from '@/components/ui/button';
import heroImage from '@assets/Picture 1_1758973161758.jpg';

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.4)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="max-w-4xl mx-auto text-white">
        <h1 
          className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
          data-testid="hero-headline"
        >
          Building Blocks of India's Clean Energy Superpower
        </h1>
        
        <p 
          className="text-lg md:text-xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed"
          data-testid="hero-subheadline"
        >
          Global-grade supplier of high-quality solar panel components such as encapsulants to PV module manufacturers
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg"
            onClick={() => scrollToSection('#products')}
            className="bg-gradient-to-r from-primary to-chart-2 text-white font-semibold px-8 py-3 text-lg hover:scale-105 transition-transform"
            data-testid="button-explore-products"
          >
            Explore Products
          </Button>
          
          <Button 
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('#contact')}
            className="border-white text-white hover:bg-white hover:text-foreground backdrop-blur-sm bg-white/10 font-semibold px-8 py-3 text-lg hover:scale-105 transition-transform"
            data-testid="button-contact-sales-hero"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}