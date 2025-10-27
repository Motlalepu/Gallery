import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Palette, Music, Upload, BarChart3, Heart, Eye, Settings } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { UploadArtworkForm } from '@/components/UploadArtworkForm';

const ArtistDashboard = () => {
  const { user, profile, loading } = useAuth();
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [stats, setStats] = useState({ artworks: 0, views: 0, likes: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        // artworks count
        const { count: artworksCount } = await supabase
          .from('artworks')
          .select('*', { head: true, count: 'exact' })
          .eq('artist_id', profile?.id);

        // likes count
      const { count: likesCount } = await (supabase as any)
        .from("likes")
        .select("*", { head: true, count: "exact" })
        .eq("artist_id", profile?.id);

      const { count: viewsCount } = await (supabase as any)
        .from("views")
        .select("*", { head: true, count: "exact" })
        .eq("artist_id", profile?.id);


        setStats({
          artworks: artworksCount ?? 0,
          likes: likesCount ?? 0,
          views: viewsCount ?? 0,
        });

        setError(null);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch stats');
      }
    };

    if (profile?.id) {
      fetchCounts();

      const interval = setInterval(fetchCounts, 15000);
      return () => clearInterval(interval);
    }
  }, [profile?.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;
  if (profile?.role !== 'artist') return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface-elevated border-b border-gray-100 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="relative">
                <Palette className="h-8 w-8 text-paintings" />
                <Music className="h-4 w-4 text-music absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="text-2xl font-heading font-semibold text-foreground">Artist Studio</h1>
                <p className="text-sm text-gray-500 font-body">Your creative dashboard</p>
              </div>
            </Link>
            <nav className="flex items-center space-x-4">
              <Link to="/">
                <Button variant="outline">Back to Gallery</Button>
              </Link>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
            Welcome back, {profile?.display_name || profile?.full_name || 'Artist'}!
          </h2>
          <p className="text-muted-foreground">
            Manage your artworks, track engagement, and grow your audience.
          </p>
        </div>

        {/* Stats */}
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Upload className="h-5 w-5 text-paintings" />
                <div>
                  <p className="text-2xl font-bold">{stats.artworks}</p>
                  <p className="text-sm text-muted-foreground">Artworks</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-music" />
                <div>
                  <p className="text-2xl font-bold">{stats.views}</p>
                  <p className="text-sm text-muted-foreground">Total Views</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-jewelry" />
                <div>
                  <p className="text-2xl font-bold">{stats.likes}</p>
                  <p className="text-sm text-muted-foreground">Likes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-crafts" />
                <div>
                  <p className="text-2xl font-bold">
                    {stats.views + stats.likes > 0
                      ? `${Math.round((stats.likes / (stats.views + stats.likes)) * 100)}%`
                      : '0%'}
                  </p>
                  <p className="text-sm text-muted-foreground">Engagement</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5 text-paintings" />
                <span>Upload Artwork</span>
              </CardTitle>
              <CardDescription>Share your art, crafts, jewelry, and music</CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Now
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Upload Your Artwork</DialogTitle>
                    <DialogDescription>
                      Share your art, crafts, jewelry, or music with the community
                    </DialogDescription>
                  </DialogHeader>
                  <UploadArtworkForm onSuccess={() => setUploadDialogOpen(false)} />
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-crafts" />
                <span>Analytics</span>
              </CardTitle>
              <CardDescription>Track views, likes, and engagement on your works</CardDescription>
                          </CardHeader>
              <CardContent>
                <Button className="w-full" variant="secondary" disabled>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  View Analytics
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Coming soon – Detailed analytics
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest uploads and interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  No activity yet. Start by uploading your first artwork!
                </p>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
};

export default ArtistDashboard;
