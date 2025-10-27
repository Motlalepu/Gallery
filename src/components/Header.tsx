import { Music, Palette, Gem, Sparkles, LogIn, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
const Header = () => {
  const { user, profile, signOut } = useAuth();

  return <header className="bg-surface-elevated border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Palette className="h-8 w-8 text-paintings" />
              <Music className="h-4 w-4 text-music absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-semibold text-foreground">
                Canvichords
              </h1>
              <p className="text-sm text-gray-500 font-body">Where Art Meets Music</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#paintings" className="flex items-center space-x-2 text-foreground hover:text-paintings smooth-transition">
              <Palette className="h-4 w-4" />
              <span className="font-body">Paintings</span>
            </a>
            <a href="#jewelry" className="flex items-center space-x-2 text-foreground hover:text-jewelry smooth-transition">
              <Gem className="h-4 w-4" />
              <span className="font-body">Jewelry</span>
            </a>
            <a href="#crafts" className="flex items-center space-x-2 text-foreground hover:text-crafts smooth-transition">
              <Sparkles className="h-4 w-4" />
              <span className="font-body">Crafts</span>
            </a>
            <a href="#music" className="flex items-center space-x-2 text-foreground hover:text-music smooth-transition">
              <Music className="h-4 w-4" />
              <span className="font-body">Music</span>
            </a>
          </nav>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={profile?.avatar_url || ''} />
                      <AvatarFallback>
                        {profile?.display_name?.[0] || profile?.full_name?.[0] || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">
                        {profile?.display_name || profile?.full_name || 'User'}
                      </p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {profile?.role || 'collector'}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  {profile?.role === 'artist' && (
                    <DropdownMenuItem asChild>
                      <Link to="/artist-dashboard">
                        <Palette className="mr-2 h-4 w-4" />
                        Artist Dashboard
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {profile?.role === 'admin' && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin">
                        <User className="mr-2 h-4 w-4" />
                        Admin Panel
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={signOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="outline" className="hidden sm:flex font-body">
                    For Artists
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button className="font-body">
                    <LogIn className="mr-2 h-4 w-4" />
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>;
};
export default Header;