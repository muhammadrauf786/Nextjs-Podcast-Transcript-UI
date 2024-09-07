"use client";
import { useState } from 'react';
import AudioPlayer from '@/components/AudioPlayer';
import SyncTranscript from '@/components/SyncTranscript';
import SearchHighlight from '@/components/SearchHighlight';
import transcriptData from '@/app/data/transcript.json';
import { Headphones } from 'lucide-react';

export default function Home() {
    const [currentTime, setCurrentTime] = useState(0);
    const [seekTime, setSeekTime] = useState<number | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    const handleWordClick = (time: number) => {
        setSeekTime(time);
        // Reset seekTime immediately so the audio player can accept future seeks to the exact same time if needed
        setTimeout(() => setSeekTime(null), 100); 
    };

    return (
        <main className="min-h-screen bg-[#f1f5f9] py-8 px-4 md:px-8 font-sans h-screen flex flex-col overflow-hidden">
            <div className="max-w-[1400px] mx-auto w-full flex flex-col h-full gap-6">
                
                <header className="flex items-center gap-3 shrink-0">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-md">
                        <Headphones className="w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none">Listen & Read</h1>
                        <p className="text-sm font-medium text-slate-500 mt-1">Interactive Podcast Player</p>
                    </div>
                </header>

                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
                    
                    {/* Left: Player & Search */}
                    <div className="lg:col-span-4 flex flex-col gap-6 h-full">
                        <AudioPlayer 
                            src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Mock public audio for demo
                            onTimeUpdate={setCurrentTime}
                            seekTime={seekTime}
                        />
                        
                        <div className="bg-slate-200/50 rounded-3xl p-6 border border-slate-200">
                            <h3 className="font-bold text-slate-700 mb-4">Find in Audio</h3>
                            <SearchHighlight value={searchQuery} onChange={setSearchQuery} />
                            
                            <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                                <strong>Pro tip:</strong> Click any sentence in the transcript to jump the audio directly to that timestamp.
                            </p>
                        </div>
                    </div>

                    {/* Right: Transcript */}
                    <div className="lg:col-span-8 h-full min-h-[400px]">
                        <SyncTranscript 
                            data={transcriptData}
                            currentTime={currentTime}
                            searchQuery={searchQuery}
                            onWordClick={handleWordClick}
                        />
                    </div>

                </div>

            </div>
        </main>
    );
}
