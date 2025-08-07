import { Heart, BookOpen } from "lucide-react";

export const Header = () => {
  return (
    <header className="bg-gradient-to-r from-background to-accent/50 border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-wellness-calming-blue shadow-lg">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-wellness-calming-blue bg-clip-text text-transparent">
                EmotionsMatter
              </h1>
              <p className="text-sm text-muted-foreground">Your personal wellness journal</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-muted-foreground">
            <BookOpen className="w-5 h-5" />
            <span className="text-sm font-medium">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};