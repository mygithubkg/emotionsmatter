import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

const Analytics = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">Analytics</h1>
          <p className="text-muted-foreground text-lg">
            Gain insights into your emotional patterns and personal growth.
          </p>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Coming Soon
            </CardTitle>
            <CardDescription>
              Analytics and insights functionality will be available soon.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This feature is under development. You'll be able to view charts and insights about your emotional patterns, journaling habits, and personal growth over time.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;