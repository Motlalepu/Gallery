import { ArrowRight, Play, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-gallery.jpg";
const HeroSection = () => {
  return <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: `url(${heroImage})`
    }}>
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]" />
      </div>
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto fade-in-up">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6">
            Where Art
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-paintings via-jewelry to-music">
              Meets Music
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 font-body max-w-2xl mx-auto leading-relaxed">
            Discover extraordinary paintings, handcrafted jewelry, unique crafts, and beautiful music 
            in our curated digital gallery space.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="group text-white px-8 py-4 text-lg font-body bg-orange-500 hover:bg-orange-400">
              Explore Gallery
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button variant="outline" size="lg" className="group border-music text-music hover:bg-music hover:text-white px-8 py-4 text-lg font-body">
              <Play className="mr-2 h-5 w-5" />
              Listen to Artists
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-1">
          <ChevronUp className="text-gray-400" size={24} />
          <div className="flex flex-col gap-0.5">
            <div className="w-8 h-0.5 bg-gray-400 rounded-full opacity-30"></div>
            <div className="w-8 h-0.5 bg-gray-400 rounded-full opacity-60"></div>
            <div className="w-8 h-0.5 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;