import { useState, useEffect } from "react";
import { Palette, Gem, Sparkles, Music } from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryCarousel from "@/components/CategoryCarousel";
import AdSlot from "@/components/AdSlot";
import MusicPlayer from "@/components/MusicPlayer";
import ArtworkDetailModal from "@/components/ArtworkDetailModal";
import { supabase } from "@/integrations/supabase/client";

// Import artwork images
import paintingAbstract from "@/assets/painting-abstract.jpg";
import paintingLandscape from "@/assets/painting-landscape.jpg";
import jewelryGold from "@/assets/jewelry-gold.jpg";
import craftsPottery from "@/assets/crafts-pottery.jpg";
const Index = () => {
  const [selectedArtwork, setSelectedArtwork] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [artworks, setArtworks] = useState<any>({
    painting: [],
    jewelry: [],
    crafts: [],
    music: []
  });

  useEffect(() => {
    const fetchArtworks = async () => {
      const { data, error } = await supabase
        .from("artworks")
        .select(`
          *,
          public_artist_profiles:artist_id (display_name, full_name)
        `)
        .order("created_at", { ascending: false });

      if (!error && data) {
        const categorized = {
          painting: data.filter(a => a.category === "painting").map(a => ({
            id: a.id,
            title: a.title,
            artist: a.public_artist_profiles?.display_name || a.public_artist_profiles?.full_name || "Unknown Artist",
            image: a.image_url || "",
            category: "paintings" as const,
            price: a.price ? `$${a.price}` : undefined,
            likes: 0,
            description: a.description,
            audio_url: a.audio_url,
            artist_id: a.artist_id
          })),
          jewelry: data.filter(a => a.category === "jewelry").map(a => ({
            id: a.id,
            title: a.title,
            artist: a.public_artist_profiles?.display_name || a.public_artist_profiles?.full_name || "Unknown Artist",
            image: a.image_url || "",
            category: "jewelry" as const,
            price: a.price ? `$${a.price}` : undefined,
            likes: 0,
            description: a.description,
            artist_id: a.artist_id
          })),
          crafts: data.filter(a => a.category === "crafts").map(a => ({
            id: a.id,
            title: a.title,
            artist: a.public_artist_profiles?.display_name || a.public_artist_profiles?.full_name || "Unknown Artist",
            image: a.image_url || "",
            category: "crafts" as const,
            price: a.price ? `$${a.price}` : undefined,
            likes: 0,
            description: a.description,
            artist_id: a.artist_id
          })),
          music: data.filter(a => a.category === "music").map(a => ({
            id: a.id,
            title: a.title,
            artist: a.public_artist_profiles?.display_name || a.public_artist_profiles?.full_name || "Unknown Artist",
            image: a.image_url || "",
            category: "music" as const,
            likes: 0,
            description: a.description,
            audio_url: a.audio_url,
            artist_id: a.artist_id
          }))
        };
        setArtworks(categorized);
      }
    };

    fetchArtworks();

    const channel = supabase
      .channel('artwork-updates')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'artworks'
      }, () => {
        fetchArtworks();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleArtworkClick = (artwork: any) => {
    setSelectedArtwork(artwork);
    setIsModalOpen(true);
  };

  // Mock data for artworks (fallback)
  const mockArtworks = {
    paintings: [{
      id: "1",
      title: "Abstract Dreams",
      artist: "Marina Silva",
      image: paintingAbstract,
      category: "paintings" as const,
      price: "$1,200",
      likes: 48
    }, {
      id: "2",
      title: "Mountain Serenity",
      artist: "David Chen",
      image: paintingLandscape,
      category: "paintings" as const,
      price: "$850",
      likes: 32
    }, {
      id: "3",
      title: "Urban Reflections",
      artist: "Sofia Martinez",
      image: paintingAbstract,
      category: "paintings" as const,
      price: "$950",
      likes: 67
    }, {
      id: "4",
      title: "Sunset Symphony",
      artist: "Alex Thompson",
      image: paintingLandscape,
      category: "paintings" as const,
      price: "$1,100",
      likes: 29
    }],
    jewelry: [{
      id: "5",
      title: "Golden Elegance Set",
      artist: "Isabella Rodriguez",
      image: jewelryGold,
      category: "jewelry" as const,
      price: "$450",
      likes: 73
    }, {
      id: "6",
      title: "Vintage Pearl Necklace",
      artist: "Emma Williams",
      image: jewelryGold,
      category: "jewelry" as const,
      price: "$320",
      likes: 41
    }, {
      id: "7",
      title: "Artisan Earrings",
      artist: "Lucia Rossi",
      image: jewelryGold,
      category: "jewelry" as const,
      price: "$180",
      likes: 55
    }, {
      id: "8",
      title: "Statement Ring",
      artist: "Grace Kim",
      image: jewelryGold,
      category: "jewelry" as const,
      price: "$280",
      likes: 38
    }],
    crafts: [{
      id: "9",
      title: "Handmade Ceramic Vase",
      artist: "Roberto Santos",
      image: craftsPottery,
      category: "crafts" as const,
      price: "$125",
      likes: 44
    }, {
      id: "10",
      title: "Artisan Bowl Set",
      artist: "Maya Patel",
      image: craftsPottery,
      category: "crafts" as const,
      price: "$95",
      likes: 36
    }, {
      id: "11",
      title: "Rustic Tea Set",
      artist: "James Wilson",
      image: craftsPottery,
      category: "crafts" as const,
      price: "$160",
      likes: 52
    }, {
      id: "12",
      title: "Garden Pottery Collection",
      artist: "Anna Kowalski",
      image: craftsPottery,
      category: "crafts" as const,
      price: "$210",
      likes: 28
    }],
    music: [{
      id: "13",
      title: "Midnight Reflections",
      artist: "Elena Rodriguez",
      image: paintingAbstract,
      // Using abstract art as album cover
      category: "music" as const,
      likes: 91
    }, {
      id: "14",
      title: "Jazz in the Rain",
      artist: "Marcus Johnson",
      image: paintingLandscape,
      category: "music" as const,
      likes: 76
    }, {
      id: "15",
      title: "Electronic Dreams",
      artist: "Luna Park",
      image: paintingAbstract,
      category: "music" as const,
      likes: 63
    }, {
      id: "16",
      title: "Classical Fusion",
      artist: "Vladimir Petrov",
      image: paintingLandscape,
      category: "music" as const,
      likes: 89
    }]
  };
  return <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Main Content */}
      <main>
        {/* Paintings Section */}
        <CategoryCarousel title="Paintings" category="paintings" artworks={artworks.painting.length > 0 ? artworks.painting : mockArtworks.paintings} icon={<Palette className="w-6 h-6" />} onArtworkClick={handleArtworkClick} />
        
        {/* Ad Slot - Between Categories */}
        <div className="py-8 bg-gray-50">
          <div className="container mx-auto px-6">
            <AdSlot id="category-banner" size="banner" />
          </div>
        </div>
        
        {/* Jewelry Section */}
        <CategoryCarousel title="Jewelry" category="jewelry" artworks={artworks.jewelry.length > 0 ? artworks.jewelry : mockArtworks.jewelry} icon={<Gem className="w-6 h-6" />} onArtworkClick={handleArtworkClick} />
        
        {/* Crafts Section */}
        <CategoryCarousel title="Crafts" category="crafts" artworks={artworks.crafts.length > 0 ? artworks.crafts : mockArtworks.crafts} icon={<Sparkles className="w-6 h-6" />} onArtworkClick={handleArtworkClick} />
        
        {/* Music Section */}
        <CategoryCarousel title="Music" category="music" artworks={artworks.music.length > 0 ? artworks.music : mockArtworks.music} icon={<Music className="w-6 h-6" />} onArtworkClick={handleArtworkClick} />
        
        {/* Sidebar Ad Space */}
        <aside className="py-16 bg-surface">
          <div className="container mx-auto px-6">
            <div className="max-w-sm mx-auto">
              <h3 className="font-heading text-lg font-semibold mb-4 text-center">Ad</h3>
              <AdSlot id="sidebar-ad" size="sidebar" />
            </div>
          </div>
        </aside>
        
        {/* Footer Banner Ad */}
        <div className="py-8 bg-background border-t">
          <div className="container mx-auto px-6">
            <AdSlot id="footer-banner" size="rectangle" />
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-foreground text-white py-16 pb-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-heading text-xl font-semibold mb-4">Canvichords</h4>
              <p className="font-body text-gray-300 leading-relaxed">
                Where art meets music. Discover extraordinary creativity from talented artists around the world.
              </p>
            </div>
            
            <div>
              <h5 className="font-body font-semibold mb-4">Categories</h5>
              <ul className="space-y-2 font-body text-gray-300">
                <li><a href="#paintings" className="hover:text-paintings transition-colors">Paintings</a></li>
                <li><a href="#jewelry" className="hover:text-jewelry transition-colors">Jewelry</a></li>
                <li><a href="#crafts" className="hover:text-crafts transition-colors">Crafts</a></li>
                <li><a href="#music" className="hover:text-music transition-colors">Music</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-body font-semibold mb-4">For Artists</h5>
              <ul className="space-y-2 font-body text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Join Platform</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-body font-semibold mb-4">Connect</h5>
              <ul className="space-y-2 font-body text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-12 pt-8 text-center">
            <p className="font-body text-gray-400">
              © 2024 Canvichords. Where art meets music.
            </p>
          </div>
        </div>
      </footer>
      
      {/* Music Player */}
      <MusicPlayer />
      
      {/* Artwork Detail Modal */}
      {selectedArtwork && <ArtworkDetailModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} artwork={selectedArtwork} />}
    </div>;
};
export default Index;