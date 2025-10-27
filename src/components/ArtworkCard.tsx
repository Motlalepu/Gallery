import { useState } from "react";
import { Heart, User, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ArtworkCardProps {
  title: string;
  artist: string;
  image: string;
  category: 'paintings' | 'jewelry' | 'crafts' | 'music';
  price?: string;
  likes?: number;
  onCardClick?: () => void;
}

const ArtworkCard = ({ title, artist, image, category, price, likes = 0, onCardClick }: ArtworkCardProps) => {
  const [currentLikes, setCurrentLikes] = useState(likes);
  const [isLiked, setIsLiked] = useState(false);
  const categoryStyles = {
    paintings: "border-t-paintings",
    jewelry: "border-t-jewelry", 
    crafts: "border-t-crafts",
    music: "border-t-music"
  };

  const categoryColors = {
    paintings: "text-paintings",
    jewelry: "text-jewelry",
    crafts: "text-crafts", 
    music: "text-music"
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiked) {
      setCurrentLikes(currentLikes - 1);
      setIsLiked(false);
    } else {
      setCurrentLikes(currentLikes + 1);
      setIsLiked(true);
    }
  };

  return (
    <Card 
      className={`artwork-card group cursor-pointer border-t-4 ${categoryStyles[category]} hover:shadow-xl transition-all duration-500`}
      onClick={onCardClick}
    >
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button variant="secondary" size="sm" className="bg-white/90 text-foreground hover:bg-white">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Details
            </Button>
          </div>
          
          {/* Heart icon */}
          <button 
            onClick={handleLike}
            className="absolute top-3 right-3 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
          >
            <Heart className={`w-4 h-4 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600 hover:text-red-500'}`} />
          </button>
        </div>
        
        <div className="p-6">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-2 line-clamp-1">
            {title}
          </h3>
          
          <div className="flex items-center text-gray-600 mb-3">
            <User className="w-4 h-4 mr-2" />
            <span className="font-body text-sm">{artist}</span>
          </div>
          
          <div className="flex items-center justify-between">
            {price && (
              <span className={`font-body font-semibold ${categoryColors[category]}`}>
                {price}
              </span>
            )}
            
            <div className="flex items-center text-gray-500">
              <Heart className="w-4 h-4 mr-1" />
              <span className="font-body text-sm">{currentLikes}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ArtworkCard;