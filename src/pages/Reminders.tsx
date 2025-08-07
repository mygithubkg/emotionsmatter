import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";

const Reminders = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-3">Reminders</h1>
            <p className="text-muted-foreground text-lg">
              Set reminders for important moments and self-care activities.
            </p>
          </div>
          <Button className="bg-gradient-to-r from-wellness-calming-blue to-wellness-soft-green hover:opacity-90">
            <Bell className="w-4 h-4 mr-2" />
            New Reminder
          </Button>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>
              Reminder functionality will be available soon.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This feature is under development. You'll be able to set personalized reminders for journaling, self-care, and important events.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reminders;