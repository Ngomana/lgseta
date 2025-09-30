"use client";

import { Button, Card, CardContent, ScrollArea } from "@athlon/ui";
import {
  Brain,
  Clock,
  Heart,
  Lightbulb,
  RefreshCw,
  Target,
  Zap,
} from "lucide-react";
import { use, useState } from "react";
import { apiClient } from "../providers.tanstack";

export default function AITipsUI() {
  type Tip = {
    id: number;
    title: string;
    content: string;
    category: string;
    icon: string;
    color: string;
  };

  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const iconMap = {
    Target,
    Clock,
    Heart,
    Brain,
    Zap,
    Lightbulb,
  };

  const dailyTips = apiClient.openai.getDailyTips.useQuery(undefined);

  const fetchTips = async () => {
    setLoading(true);
    setError(null);

    try {
      //Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Use the API client to fetch tips
      const AITips = await dailyTips.refetch();
      if (!AITips.data || AITips.data.length === 0) {
        throw new Error("No tips available at the moment.");
      }

      const shuffledTips = [...AITips.data].sort(() => Math.random() - 0.5);
      const mappedTips: Tip[] = shuffledTips.map((tip) => ({
        ...tip,
        id: Number(tip.id),
      }));
      setTips(mappedTips);
    } catch (err) {
      setError("Failed to load tips. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useState(() => {
    fetchTips();
  });

  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="p-4 bg-gray-200 rounded-lg animate-pulse">
          <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-full"></div>
        </div>
      ))}
    </div>
  );

  const ErrorState = () => (
    <Card className="p-6 bg-red-100 text-red-700 border-red-600 rounded-lg">
      <CardContent className="space-y-4">
        <h2 className="text-lg font-semibold">Error</h2>
        <p>{error}</p>
        <button
          onClick={fetchTips}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
        >
          Retry
        </button>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6">
      <ScrollArea className="h-[80vh] w-full shadow-sm">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
              <Lightbulb className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-right text-gray-900 dark:text-gray-100 mb-4">
              Daily Quick Tips
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Discover actionable insights and practical tips to enhance your
              daily workflow. These tips are designed to help you solve everyday
              tech challenges.
            </p>
            <Button
              onClick={fetchTips}
              disabled={loading}
              size="lg"
              className="gap-2"
            >
              <RefreshCw
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
              {loading ? "Loading Tips..." : "Refresh Tips"}
            </Button>
          </div>
          {/* Tips Grid */}
          {error ? (
            <ErrorState />
          ) : loading ? (
            <LoadingSkeleton />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tips.map((tip) => {
                //   const IconComponent = iconMap[tip.icon] || Lightbulb;
                return (
                  <Card
                    key={tip.id}
                    className={`border ${tip.color} rounded-lg`}
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center space-x-4">
                        {/* <IconComponent className={`w-8 h-8 ${tip.color}`} /> */}
                        <h2 className="text-lg font-semibold">{tip.title}</h2>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {tip.content}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
