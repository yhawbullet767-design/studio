"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plug, Loader2 } from 'lucide-react';

interface FirebaseConnectProps {
  isConnected: boolean;
  isLoading: boolean;
  projectId: string;
}

export default function FirebaseConnect({ isConnected, isLoading, projectId }: FirebaseConnectProps) {
  
  const getStatusText = () => {
    if (isLoading) return 'Connecting...';
    if (isConnected) return 'Connected';
    return 'Disconnected';
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Firebase Connection</CardTitle>
                <CardDescription>
                  {isLoading 
                    ? `Connecting to project: ${projectId}` 
                    : `Project: ${projectId}`
                  }
                </CardDescription>
            </div>
            <Badge variant={isConnected ? "default" : "destructive"} className={`transition-colors ${isConnected ? 'bg-green-500' : ''}`}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plug className="mr-2 h-4 w-4" /> }
                {getStatusText()}
            </Badge>
        </div>
      </CardHeader>
    </Card>
  );
}
