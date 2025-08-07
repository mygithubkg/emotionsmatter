import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Lock, ArrowLeft } from "lucide-react";
import { Heart, Smile, Frown, Angry, Zap, Coffee } from 'lucide-react';

// --- Type Definitions ---
interface Entry {
  id: string;
  content: string;
  emotion: string;
  date: string;
}

interface EntryHistoryProps {
  entries: Entry[];
  onSelectEntry: (entry: Entry) => void;
  onBack: () => void;
}

// --- Helper Function ---
const getEmotionData = (label) => {
    const emotionMap = {
      Loved: { icon: Heart, color: "text-red-500", bgColor: "bg-red-100" },
      Happy: { icon: Smile, color: "text-blue-500", bgColor: "bg-blue-100" },
      Calm: { icon: Coffee, color: "text-green-500", bgColor: "bg-green-100" },
      Excited: { icon: Zap, color: "text-purple-500", bgColor: "bg-purple-100" },
      Sad: { icon: Frown, color: "text-gray-500", bgColor: "bg-gray-100" },
      Angry: { icon: Angry, color: "text-orange-600", bgColor: "bg-orange-100" },
    };
    return emotionMap[label] || { icon: BookOpen, color: "text-slate-400", bgColor: "bg-slate-100" };
};

// --- Component ---
export const EntryHistory = ({ entries, onSelectEntry, onBack }: EntryHistoryProps) => {
    const listVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.07
        }
      }
    };
    
    const itemVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    };

    if (entries.length === 0) {
        return (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-slate-500">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No entries yet</p>
              <p className="text-sm">Start writing about your feelings to see them here.</p>
            </div>
          </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto w-full">
            <div className="flex items-center justify-between mb-6">
                 <motion.button whileTap={{scale: 0.9}} onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 transition-colors">
                    <ArrowLeft className="w-6 h-6 text-slate-700" />
                </motion.button>
                <h2 className="text-2xl font-bold text-slate-800">My Journal</h2>
                <div className="w-8"></div>
            </div>
            <motion.div variants={listVariants} initial="hidden" animate="visible" className="space-y-4">
                {entries.map(entry => {
                    const EmotionIcon = getEmotionData(entry.emotion).icon;
                    return (
                        <motion.div
                            key={entry.id}
                            variants={itemVariants}
                            onClick={() => onSelectEntry(entry)}
                            className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg cursor-pointer transition-shadow duration-200 flex items-center justify-between"
                        >
                            <div className="flex items-center gap-4 flex-grow min-w-0">
                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getEmotionData(entry.emotion).bgColor}`}>
                                    <EmotionIcon className={`w-6 h-6 ${getEmotionData(entry.emotion).color}`} />
                                </div>
                                <div className="flex-grow min-w-0">
                                    <p className="font-bold text-slate-800 truncate">{entry.content}</p>
                                    <p className="text-sm text-slate-500">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            </div>
                            <Lock className="w-5 h-5 text-slate-400 ml-4 flex-shrink-0" />
                        </motion.div>
                    )
                })}
            </motion.div>
        </div>
    );
};
