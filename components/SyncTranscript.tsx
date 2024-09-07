"use client";
import React, { useRef, useEffect } from 'react';

export interface TranscriptLine {
    id: string;
    start: number;
    end: number;
    text: string;
}

interface SyncTranscriptProps {
    data: TranscriptLine[];
    currentTime: number;
    searchQuery: string;
    onWordClick: (time: number) => void;
}

// Memoized Sentence component prevents 1000s of lines from re-rendering every 250ms
const Sentence = React.memo(({ 
    line, 
    isActive, 
    searchQuery, 
    onClick 
}: { 
    line: TranscriptLine; 
    isActive: boolean; 
    searchQuery: string;
    onClick: () => void;
}) => {
    const isMatch = searchQuery && line.text.toLowerCase().includes(searchQuery.toLowerCase());

    return (
        <span 
            onClick={onClick}
            className={\`
                inline cursor-pointer transition-colors duration-300 mr-2 leading-loose
                \${isActive ? 'bg-indigo-100 text-indigo-900 font-bold px-1 rounded' : 'text-slate-500 hover:text-slate-800'}
                \${isMatch && !isActive ? 'bg-yellow-200 text-yellow-900' : ''}
            \`}
        >
            {line.text}
        </span>
    );
});
Sentence.displayName = 'Sentence';


export default function SyncTranscript({ data, currentTime, searchQuery, onWordClick }: SyncTranscriptProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Auto-scroll logic (simplified for PRD)
    useEffect(() => {
        const activeEl = containerRef.current?.querySelector('.bg-indigo-100');
        if (activeEl && containerRef.current) {
            // Only auto-scroll if it's out of view to avoid fighting user scroll
            const container = containerRef.current;
            const topPos = (activeEl as HTMLElement).offsetTop;
            
            if (topPos < container.scrollTop || topPos > container.scrollTop + container.clientHeight - 100) {
                container.scrollTo({
                    top: topPos - 150, // Offset
                    behavior: 'smooth'
                });
            }
        }
    }, [currentTime]);

    return (
        <div 
            ref={containerRef}
            className="w-full h-full overflow-y-auto bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-200 custom-scrollbar text-lg"
        >
            <div className="max-w-3xl mx-auto">
                {data.map(line => (
                    <Sentence 
                        key={line.id}
                        line={line}
                        isActive={currentTime >= line.start && currentTime < line.end}
                        searchQuery={searchQuery}
                        onClick={() => onWordClick(line.start)}
                    />
                ))}
            </div>
        </div>
    );
}
