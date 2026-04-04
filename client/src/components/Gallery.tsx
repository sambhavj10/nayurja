import rooftopImage from '@assets/generated_images/Rooftop_solar_installation_bbd4c6d4.png';
import controlRoomImage from '@assets/generated_images/Clean_energy_control_room_93dfbb0f.png';
import utilityFarmImage from '@assets/generated_images/Utility_solar_farm_landscape_f7cdfd65.png';
import bessImage from '@assets/generated_images/BESS_containerized_storage_system_033ba70c.png';
import encapsulantsImage from '@assets/generated_images/Solar_encapsulant_film_product_ae6faf19.png';
import junctionBoxImage from '@assets/generated_images/Solar_junction_box_product_c3efb7ec.png';

export default function Gallery() {
  const galleryImages = [
    {
      src: utilityFarmImage,
      alt: 'Large-scale utility solar farm with thousands of panels',
      caption: 'Utility-Scale Solar Farms'
    },
    {
      src: rooftopImage,
      alt: 'Commercial rooftop solar installation',
      caption: 'Commercial Rooftop Arrays'
    },
    {
      src: bessImage,
      alt: 'Containerized battery energy storage systems',
      caption: 'BESS Container Solutions'
    },
    {
      src: controlRoomImage,
      alt: 'Clean energy monitoring and control room',
      caption: 'Advanced Control Systems'
    },
    {
      src: encapsulantsImage,
      alt: 'Solar encapsulant film for module manufacturing',
      caption: 'High-Performance Materials'
    },
    {
      src: junctionBoxImage,
      alt: 'Waterproof solar junction boxes',
      caption: 'Reliable Components'
    }
  ];

  return (
    <section className="py-16 bg-muted/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            data-testid="gallery-title"
          >
            Our Impact
          </h2>
          <p 
            className="text-lg text-muted-foreground"
            data-testid="gallery-description"
          >
            Powering India's clean energy transformation across utility, commercial, and residential segments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-video hover-elevate transition-all duration-300"
              data-testid={`gallery-item-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
                data-testid={`gallery-image-${index}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p 
                    className="font-medium"
                    data-testid={`gallery-caption-${index}`}
                  >
                    {image.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}