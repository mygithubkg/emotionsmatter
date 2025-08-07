import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PenTool, CheckSquare, Bell, DollarSign, BarChart3, Heart, Brain, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 bg-gradient-to-r from-wellness-calming-blue to-wellness-soft-green bg-clip-text text-transparent">
            EmotionsMatter
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Your personal companion for emotional wellness, daily reflection, and mindful living. 
            Track your feelings, organize your thoughts, and build healthier habits.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-wellness-calming-blue to-wellness-soft-green hover:opacity-90">
              <Link to="/journal">
                <PenTool className="w-5 h-5 mr-2" />
                Start Journaling
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/analytics">
                <BarChart3 className="w-5 h-5 mr-2" />
                View Analytics
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <PenTool className="w-6 h-6 mr-3 text-wellness-calming-blue" />
                Personal Journal
              </CardTitle>
              <CardDescription>
                Write about your daily experiences and emotions in a secure, private space.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link to="/journal">Open Journal</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <CheckSquare className="w-6 h-6 mr-3 text-wellness-soft-green" />
                Task Management
              </CardTitle>
              <CardDescription>
                Organize your daily tasks and boost productivity with mindful planning.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link to="/tasks">Manage Tasks</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Bell className="w-6 h-6 mr-3 text-wellness-warm-orange" />
                Smart Reminders
              </CardTitle>
              <CardDescription>
                Set gentle reminders for self-care, journaling, and important moments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link to="/reminders">Set Reminders</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <DollarSign className="w-6 h-6 mr-3 text-wellness-accent-purple" />
                Expense Tracking
              </CardTitle>
              <CardDescription>
                Monitor your spending habits and maintain financial wellness.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link to="/expenses">Track Expenses</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <BarChart3 className="w-6 h-6 mr-3 text-wellness-calming-blue" />
                Analytics & Insights
              </CardTitle>
              <CardDescription>
                Discover patterns in your emotions and track your personal growth.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="ghost" className="w-full">
                <Link to="/analytics">View Analytics</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Heart className="w-6 h-6 mr-3 text-red-400" />
                Wellness Hub
              </CardTitle>
              <CardDescription>
                Access resources, tips, and tools for better mental health.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full" disabled>
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Benefits Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">Why Choose EmotionsMatter?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Brain className="w-12 h-12 mx-auto mb-4 text-wellness-calming-blue" />
              <h3 className="text-xl font-semibold mb-2">Mindful Reflection</h3>
              <p className="text-muted-foreground">
                Develop deeper self-awareness through guided journaling and emotional tracking.
              </p>
            </div>
            <div className="text-center">
              <Heart className="w-12 h-12 mx-auto mb-4 text-red-400" />
              <h3 className="text-xl font-semibold mb-2">Emotional Wellness</h3>
              <p className="text-muted-foreground">
                Build healthier emotional habits with personalized insights and gentle reminders.
              </p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-wellness-soft-green" />
              <h3 className="text-xl font-semibold mb-2">Private & Secure</h3>
              <p className="text-muted-foreground">
                Your thoughts and feelings are protected with enterprise-grade security.
              </p>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-wellness-calming-blue/10 to-wellness-soft-green/10 rounded-2xl p-8 border border-border/50 backdrop-blur-sm">
            <blockquote className="text-2xl font-medium text-foreground mb-4">
              "The greatest thing in the world is to know how to belong to oneself."
            </blockquote>
            <cite className="text-sm text-muted-foreground">— Michel de Montaigne</cite>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;