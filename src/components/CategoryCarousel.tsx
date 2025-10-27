import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ArtworkCard from "./ArtworkCard";
import { useState, useRef, useEffect } from "react";

interface Artwork {
  id: string;
  title: string;
  artist: string;
  image: string;
  category: 'paintings' | 'jewelry' | 'crafts' | 'music';
  price?: string;
  likes?: number;
}

interface CategoryCarouselProps {
  title: string;
  category: 'paintings' | 'jewelry' | 'crafts' | 'music';
  artworks: Artwork[];
  icon: React.ReactNode;
  onArtworkClick?: (artwork: Artwork) => void;
}

const CategoryCarousel = ({ title, category, artworks, icon, onArtworkClick }: CategoryCarouselProps) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const categoryColors = {
    paintings: "text-paintings",
    jewelry: "text-jewelry", 
    crafts: "text-crafts",
    music: "text-music"
  };
  
  const categoryGradients = {
    paintings: "category-paintings",
    jewelry: "category-jewelry",
    crafts: "category-crafts", 
    music: "category-music"
  };

  const scroll = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    
    const scrollAmount = 320; // Card width + gap
    const newPosition = direction === 'left' 
      ? Math.max(0, scrollPosition - scrollAmount)
      : Math.min(
          carouselRef.current.scrollWidth - carouselRef.current.clientWidth,
          scrollPosition + scrollAmount
        );
    
    carouselRef.current.scrollTo({
      left: newPosition,
      behavior: 'smooth'
    });
    
    setScrollPosition(newPosition);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (carouselRef.current) {
        setScrollPosition(carouselRef.current.scrollLeft);
      }
    };

    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', handleScroll);
      return () => carousel.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section id={category} className="py-16">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-xl ${categoryGradients[category]} text-white`}>
              {icon}
            </div>
            <div>
              <h2 className={`text-3xl font-heading font-bold ${categoryColors[category]} mb-1`}>
                {title}
              </h2>
              <p className="text-gray-600 font-body">
                Discover beautiful {category} from talented artists
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => scroll('left')}
              disabled={scrollPosition <= 0}
              className="rounded-full"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => scroll('right')}
              disabled={carouselRef.current && scrollPosition >= carouselRef.current.scrollWidth - carouselRef.current.clientWidth}
              className="rounded-full"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div 
          ref={carouselRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {artworks.map((artwork) => (
            <div key={artwork.id} className="flex-none w-80">
              <ArtworkCard 
                {...artwork} 
                onCardClick={() => onArtworkClick?.(artwork)}
              />
            </div>
          ))}
        </div>
        
        {/* View All Link */}
        <div className="text-center mt-8">
          <Button 
            variant="outline" 
            className={`${categoryColors[category]} border-current hover:bg-current hover:text-white font-body`}
          >
            View All {title}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CategoryCarousel;