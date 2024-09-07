"use client";
import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

interface AudioPlayerProps {
    src: string;
    onTimeUpdate: (time: number) => void;
    seekTime: number | null; // Controlled externally when clicking transcript
}

export default function AudioPlayer({ src, onTimeUpdate, seekTime }: AudioPlayerProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    // Handle external seeks
    useEffect(() => {
        if (seekTime !== null && audioRef.current) {
            audioRef.current.currentTime = seekTime;
            setCurrentTime(seekTime);
            if (!isPlaying) {
                audioRef.current.play();
                setIsPlaying(true);
            }
        }
    }, [seekTime]);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const time = audioRef.current.currentTime;
            setCurrentTime(time);
            onTimeUpdate(time);
        }
    };

    const formatTime = (time: number) => {
        const m = Math.floor(time / 60);
        const s = Math.floor(time % 60);
        return \`\${m}:\${s.toString().padStart(2, '0')}\`;
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = Number(e.target.value);
        if (audioRef.current) {
            audioRef.current.currentTime = time;
            setCurrentTime(time);
            onTimeUpdate(time);
        }
    };

    return (
        <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-2xl flex flex-col gap-4">
            <audio 
                ref={audioRef} 
                src={src} 
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onEnded={() => setIsPlaying(false)}
            />
            
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-indigo-600 rounded-xl shadow-lg shrink-0 flex items-center justify-center font-bold text-xl">
                    AI
                </div>
                <div>
                    <h3 className="font-bold text-lg">The Future Tech Podcast</h3>
                    <p className="text-slate-400 text-sm">Episode 42: Neural Networks Explained</p>
                </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                <span>{formatTime(currentTime)}</span>
                <input 
                    type="range" 
                    min={0} 
                    max={duration || 100} 
                    value={currentTime} 
                    onChange={handleSeek}
                    className="flex-1 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer accent-indigo-500"
                />
                <span>{formatTime(duration)}</span>
            </div>

            <div className="flex items-center justify-center gap-6 mt-2">
                <button className="text-slate-400 hover:text-white transition-colors">
                    <SkipBack className="w-6 h-6" />
                </button>
                <button 
                    onClick={togglePlay}
                    className="w-14 h-14 bg-white text-slate-900 rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                >
                    {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                </button>
                <button className="text-slate-400 hover:text-white transition-colors">
                    <SkipForward className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
}
