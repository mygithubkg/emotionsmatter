import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";

const Expenses = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-3">Expenses</h1>
            <p className="text-muted-foreground text-lg">
              Track your daily expenses and maintain financial wellness.
            </p>
          </div>
          <Button className="bg-gradient-to-r from-wellness-calming-blue to-wellness-soft-green hover:opacity-90">
            <DollarSign className="w-4 h-4 mr-2" />
            Add Expense
          </Button>
        </div>

        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>
              Expense tracking functionality will be available soon.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              This feature is under development. You'll be able to track your expenses and analyze spending patterns for better financial wellness.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Expenses;