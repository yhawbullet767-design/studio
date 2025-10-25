"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plug, Loader2 } from 'lucide-react';

interface FirebaseConnectProps {
  isConnected: boolean;
  isLoading: boolean;
  connect: (projectId: string) => void;
}

export default function FirebaseConnect({ isConnected, isLoading, connect }: FirebaseConnectProps) {
  const [projectId, setProjectId] = useState('sensor-stats-demo');

  const handleConnect = () => {
    connect(projectId);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Firebase Connection</CardTitle>
                <CardDescription>Enter your Firebase Project ID to connect to the database.</CardDescription>
            </div>
            <Badge variant={isConnected ? "default" : "destructive"} className={`transition-colors ${isConnected ? 'bg-green-500' : ''}`}>
                <Plug className="mr-2 h-4 w-4" />
                {isConnected ? 'Connected' : 'Disconnected'}
            </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex w-full max-w-sm items-center space-x-2">
          <Input 
            type="text" 
            placeholder="Firebase Project ID" 
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            disabled={isConnected || isLoading}
          />
          <Button 
            type="submit" 
            onClick={handleConnect}
            disabled={isConnected || isLoading}
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? 'Connecting...' : 'Connect'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
