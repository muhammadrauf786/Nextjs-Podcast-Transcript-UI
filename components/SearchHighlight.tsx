"use client";
import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchHighlightProps {
    value: string;
    onChange: (val: string) => void;
}

export default function SearchHighlight({ value, onChange }: SearchHighlightProps) {
    return (
        <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder="Search transcript (e.g. 'neural network')..."
                className="w-full pl-12 pr-12 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700"
            />
            {value && (
                <button 
                    onClick={() => onChange("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 text-slate-500"
                >
                    <X className="w-4 h-4" />
                </button>
            )}
        </div>
    );
}
