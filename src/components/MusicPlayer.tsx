// import { useState, useRef, useEffect } from "react";
// import { Play, Pause, SkipBack, SkipForward, Volume2, Heart } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Slider } from "@/components/ui/slider";

// const MusicPlayer = () => {
//   const audioRef = useRef<HTMLAudioElement>(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [currentTime, setCurrentTime] = useState([0]);
//   const [duration, setDuration] = useState(0);
//   const [volume, setVolume] = useState([75]);
//   const [isLiked, setIsLiked] = useState(false);
//   const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

//   const tracks = [
//     {
//       title: "Midnight Reflections",
//       artist: "Elena Rodriguez",
//       duration: "3:42",
//       audio: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" // Sample audio
//     },
//     {
//       title: "Jazz in the Rain",
//       artist: "Marcus Johnson", 
//       duration: "4:15",
//       audio: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" // Sample audio
//     },
//     {
//       title: "Electronic Dreams",
//       artist: "Luna Park",
//       duration: "3:58",
//       audio: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" // Sample audio
//     }
//   ];

//   const currentTrack = tracks[currentTrackIndex];

//   useEffect(() => {
//     if (audioRef.current) {
//       audioRef.current.volume = volume[0] / 100;
//     }
//   }, [volume]);

//   useEffect(() => {
//     if (audioRef.current) {
//       const audio = audioRef.current;
      
//       const updateTime = () => {
//         setCurrentTime([audio.currentTime]);
//       };
      
//       const updateDuration = () => {
//         setDuration(audio.duration);
//       };
      
//       const handleEnded = () => {
//         handleNext();
//       };
      
//       audio.addEventListener('timeupdate', updateTime);
//       audio.addEventListener('loadedmetadata', updateDuration);
//       audio.addEventListener('ended', handleEnded);
      
//       return () => {
//         audio.removeEventListener('timeupdate', updateTime);
//         audio.removeEventListener('loadedmetadata', updateDuration);
//         audio.removeEventListener('ended', handleEnded);
//       };
//     }
//   }, [currentTrackIndex]);

//   const handlePlayPause = () => {
//     if (audioRef.current) {
//       if (isPlaying) {
//         audioRef.current.pause();
//       } else {
//         audioRef.current.play();
//       }
//       setIsPlaying(!isPlaying);
//     }
//   };

//   const handlePrevious = () => {
//     const prevIndex = currentTrackIndex > 0 ? currentTrackIndex - 1 : tracks.length - 1;
//     setCurrentTrackIndex(prevIndex);
//     setIsPlaying(false);
//   };

//   const handleNext = () => {
//     const nextIndex = currentTrackIndex < tracks.length - 1 ? currentTrackIndex + 1 : 0;
//     setCurrentTrackIndex(nextIndex);
//     setIsPlaying(false);
//   };

//   const handleSeek = (value: number[]) => {
//     if (audioRef.current) {
//       audioRef.current.currentTime = value[0];
//       setCurrentTime(value);
//     }
//   };

//   const formatTime = (time: number) => {
//     const minutes = Math.floor(time / 60);
//     const seconds = Math.floor(time % 60);
//     return `${minutes}:${seconds.toString().padStart(2, '0')}`;
//   };

//   return (
//     <div className="fixed bottom-0 left-0 right-0 bg-surface-elevated border-t border-gray-200 backdrop-blur-md z-50">
//       <audio ref={audioRef} src={currentTrack.audio} />
//       <div className="container mx-auto px-6 py-4">
//         <div className="flex items-center justify-between">
//           {/* Track Info */}
//           <div className="flex items-center space-x-4 min-w-0 flex-1">
//             <div className="w-12 h-12 bg-music rounded-lg flex-shrink-0"></div>
//             <div className="min-w-0">
//               <h4 className="font-body font-medium text-foreground text-sm truncate">
//                 {currentTrack.title}
//               </h4>
//               <p className="text-gray-500 text-xs truncate">
//                 {currentTrack.artist}
//               </p>
//             </div>
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={() => setIsLiked(!isLiked)}
//               className="flex-shrink-0 hidden sm:flex"
//             >
//               <Heart 
//                 className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} 
//               />
//             </Button>
//           </div>

//           {/* Player Controls */}
//           <div className="flex flex-col items-center space-y-2 flex-1 max-w-md">
//             <div className="flex items-center space-x-4">
//               <Button variant="ghost" size="icon" className="hidden sm:flex" onClick={handlePrevious}>
//                 <SkipBack className="w-4 h-4" />
//               </Button>
              
//               <Button 
//                 variant="ghost" 
//                 size="icon"
//                 onClick={handlePlayPause}
//                 className="bg-music hover:bg-music-glow text-white w-10 h-10"
//               >
//                 {isPlaying ? (
//                   <Pause className="w-5 h-5" />
//                 ) : (
//                   <Play className="w-5 h-5 ml-0.5" />
//                 )}
//               </Button>
              
//               <Button variant="ghost" size="icon" className="hidden sm:flex" onClick={handleNext}>
//                 <SkipForward className="w-4 h-4" />
//               </Button>
//             </div>

//             {/* Progress Bar */}
//             <div className="flex items-center space-x-2 w-full">
//               <span className="text-xs text-gray-500 font-mono">{formatTime(currentTime[0])}</span>
//               <Slider
//                 value={currentTime}
//                 onValueChange={handleSeek}
//                 max={duration || 100}
//                 step={1}
//                 className="flex-1"
//               />
//               <span className="text-xs text-gray-500 font-mono">{formatTime(duration)}</span>
//             </div>
//           </div>

//           {/* Volume Control */}
//           <div className="hidden md:flex items-center space-x-2 flex-1 justify-end">
//             <Volume2 className="w-4 h-4 text-gray-500" />
//             <Slider
//               value={volume}
//               onValueChange={setVolume}
//               max={100}
//               step={1}
//               className="w-24"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MusicPlayer;

import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { supabase } from "@/integrations/supabase/client";

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState([0]);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState([75]);
  const [isLiked, setIsLiked] = useState(false);
  const [tracks, setTracks] = useState<any[]>([]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  // 🎵 Fetch uploaded songs from Supabase
  useEffect(() => {
    const fetchTracks = async () => {
      const { data, error } = await supabase
        .from("artworks")
        .select("id, title, description, audio_url, artist_id")
        .eq("category", "music")
        .not("audio_url", "is", null)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching tracks:", error.message);
      } else {
        setTracks(data || []);
      }
    };

    fetchTracks();
  }, []);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0] / 100;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current;
      const updateTime = () => setCurrentTime([audio.currentTime]);
      const updateDuration = () => setDuration(audio.duration);
      const handleEnded = () => handleNext();

      audio.addEventListener("timeupdate", updateTime);
      audio.addEventListener("loadedmetadata", updateDuration);
      audio.addEventListener("ended", handleEnded);

      return () => {
        audio.removeEventListener("timeupdate", updateTime);
        audio.removeEventListener("loadedmetadata", updateDuration);
        audio.removeEventListener("ended", handleEnded);
      };
    }
  }, [currentTrackIndex]);

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handlePrevious = () => {
    setCurrentTrackIndex((prev) =>
      prev > 0 ? prev - 1 : tracks.length - 1
    );
    setIsPlaying(false);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) =>
      prev < tracks.length - 1 ? prev + 1 : 0
    );
    setIsPlaying(false);
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  if (tracks.length === 0)
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-surface-elevated text-center py-3 text-gray-500 border-t">
        No songs uploaded yet 🎧
      </div>
    );

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface-elevated border-t border-gray-200 backdrop-blur-md z-50">
      <audio ref={audioRef} src={currentTrack?.audio_url} />
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Track Info */}
          <div className="flex items-center space-x-4 min-w-0 flex-1">
            <div className="w-12 h-12 bg-music rounded-lg flex-shrink-0"></div>
            <div className="min-w-0">
              <h4 className="font-body font-medium text-foreground text-sm truncate">
                {currentTrack?.title || "Unknown Title"}
              </h4>
              <p className="text-gray-500 text-xs truncate">
                {currentTrack?.artist_id || "Unknown Artist"}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsLiked(!isLiked)}
              className="flex-shrink-0 hidden sm:flex"
            >
              <Heart
                className={`w-4 h-4 ${
                  isLiked ? "fill-red-500 text-red-500" : "text-gray-500"
                }`}
              />
            </Button>
          </div>

          {/* Player Controls */}
          <div className="flex flex-col items-center space-y-2 flex-1 max-w-md">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="hidden sm:flex" onClick={handlePrevious}>
                <SkipBack className="w-4 h-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={handlePlayPause}
                className="bg-music hover:bg-music-glow text-white w-10 h-10"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" />
                )}
              </Button>

              <Button variant="ghost" size="icon" className="hidden sm:flex" onClick={handleNext}>
                <SkipForward className="w-4 h-4" />
              </Button>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center space-x-2 w-full">
              <span className="text-xs text-gray-500 font-mono">
                {formatTime(currentTime[0])}
              </span>
              <Slider
                value={currentTime}
                onValueChange={handleSeek}
                max={duration || 100}
                step={1}
                className="flex-1"
              />
              <span className="text-xs text-gray-500 font-mono">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume Control */}
          <div className="hidden md:flex items-center space-x-2 flex-1 justify-end">
            <Volume2 className="w-4 h-4 text-gray-500" />
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="w-24"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
