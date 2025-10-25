"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface StatCardProps {
  title: string;
  value: number | undefined | null;
  unit: string;
  icon: React.ReactNode;
  isLoading: boolean;
}

export default function StatCard({ title, value, unit, icon, isLoading }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-8 w-3/4" />
        ) : (
          <div className="text-2xl font-bold">
            {value !== undefined && value !== null ? `${value} ${unit}` : 'N/A'}
          </div>
        )}
        {!isLoading && <p className="text-xs text-muted-foreground">Latest reading</p>}
      </CardContent>
    </Card>
  );
}
