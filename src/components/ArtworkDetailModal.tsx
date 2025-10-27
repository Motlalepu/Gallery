import { useState, useEffect } from "react";
import { Heart, User, X, Share2, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface ArtworkDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  artwork: {
    id: string;
    title: string;
    artist: string;
    image: string;
    category: 'paintings' | 'jewelry' | 'crafts' | 'music';
    price?: string;
    likes: number;
    description?: string;
    audio_url?: string;
    artist_id?: string;
  };
}

const ArtworkDetailModal = ({ isOpen, onClose, artwork }: ArtworkDetailModalProps) => {
  const { toast } = useToast();
  const [likes, setLikes] = useState(artwork.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [artistSongs, setArtistSongs] = useState<any[]>([]);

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

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  useEffect(() => {
    const fetchArtistSongs = async () => {
      if (artwork.category === 'music' && artwork.artist_id) {
        const { data, error } = await supabase
          .from("artworks")
          .select(`
            *,
            public_artist_profiles:artist_id (display_name, full_name)
          `)
          .eq("artist_id", artwork.artist_id)
          .eq("category", "music")
          .neq("id", artwork.id)
          .order("created_at", { ascending: false });

        if (!error && data) {
          setArtistSongs(data.map(song => ({
            id: song.id,
            title: song.title,
            audio_url: song.audio_url,
            image: song.image_url
          })));
        }
      }
    };

    fetchArtistSongs();
  }, [artwork.category, artwork.artist_id, artwork.id]);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}?artwork=${artwork.id}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: artwork.title,
          text: `Check out "${artwork.title}" by ${artwork.artist} on Canvichords`,
          url: shareUrl
        });
        toast({
          title: "Shared successfully!",
          description: "Thanks for sharing this artwork",
        });
      } catch (error) {
        // User cancelled share, no need to show error
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied!",
        description: "Artwork link has been copied to clipboard",
      });
    }
  };

  const handleInquire = () => {
    const subject = encodeURIComponent(`Inquiry about: ${artwork.title}`);
    const body = encodeURIComponent(
      `Hi ${artwork.artist},\n\nI'm interested in learning more about your artwork "${artwork.title}".\n\nPlease let me know more details.\n\nThank you!`
    );
    
    // For now, show a toast with instructions
    toast({
      title: "Contact the artist",
      description: `To inquire about this artwork, please reach out to ${artwork.artist} directly.`,
    });
    
    // Alternative: Open email client (uncomment if preferred)
    // window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">{artwork.title}</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute right-4 top-4 z-10"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative">
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          
          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                {artwork.title}
              </h1>
              
              <div className="flex items-center text-gray-600 mb-4">
                <User className="w-5 h-5 mr-2" />
                <span className="font-body text-lg">{artwork.artist}</span>
              </div>
              
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${categoryGradients[artwork.category]} text-white`}>
                {artwork.category.charAt(0).toUpperCase() + artwork.category.slice(1)}
              </div>
            </div>
            
            {artwork.description && (
              <div>
                <h3 className="font-heading text-lg font-semibold mb-2">Description</h3>
                <p className="font-body text-gray-700 leading-relaxed">
                  {artwork.description}
                </p>
              </div>
            )}
            
            {artwork.price && (
              <div>
                <h3 className="font-heading text-lg font-semibold mb-2">Price</h3>
                <span className={`text-2xl font-bold ${categoryColors[artwork.category]}`}>
                  {artwork.price}
                </span>
              </div>
            )}
            
            {/* Actions */}
            <div className="flex items-center space-x-4 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                size="lg"
                onClick={handleLike}
                className={`flex items-center space-x-2 ${isLiked ? 'text-red-500 border-red-500' : ''}`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500' : ''}`} />
                <span>{likes}</span>
              </Button>
              
              <Button
                variant="outline" 
                size="lg"
                onClick={handleShare}
                className="flex items-center space-x-2"
              >
                <Share2 className="w-5 h-5" />
                <span>Share</span>
              </Button>
              
              {artwork.price && (
                <Button
                  size="lg"
                  onClick={handleInquire}
                  className={`${categoryGradients[artwork.category]} text-white hover:opacity-90`}
                >
                  Inquire
                </Button>
              )}
            </div>

            {/* Audio player for music */}
            {artwork.category === 'music' && artwork.audio_url && (
              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-heading text-lg font-semibold mb-2">Listen Now</h3>
                <audio controls className="w-full">
                  <source src={artwork.audio_url} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            )}

            {/* Other songs from this artist */}
            {artwork.category === 'music' && artistSongs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-heading text-lg font-semibold mb-3">More from {artwork.artist}</h3>
                <div className="space-y-2">
                  {artistSongs.map((song) => (
                    <Card key={song.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-3">
                          <Music className="w-4 h-4 text-music" />
                          <div className="flex-1">
                            <p className="font-medium text-sm">{song.title}</p>
                          </div>
                          {song.audio_url && (
                            <audio controls className="h-8">
                              <source src={song.audio_url} type="audio/mpeg" />
                            </audio>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ArtworkDetailModal;