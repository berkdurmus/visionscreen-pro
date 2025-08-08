"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Eye,
  Palette,
  Contrast,
  Grid3x3,
  Search,
  Zap,
  Clock,
  ArrowRight,
  Info,
} from "lucide-react";

const visionTests = [
  {
    id: "visual-acuity",
    name: "Visual Acuity Test",
    description: "Measure the sharpness and clarity of your vision",
    icon: Eye,
    duration: "5-10 min",
    category: "basic",
    color: "blue",
    requirements: [
      "Good lighting",
      "Correct screen distance",
      "Glasses if needed",
    ],
  },
  {
    id: "color-vision",
    name: "Color Vision Test",
    description: "Check for color blindness using Ishihara plates",
    icon: Palette,
    duration: "3-5 min",
    category: "basic",
    color: "green",
    requirements: ["True color display", "No color filters", "Good lighting"],
  },
  {
    id: "contrast-sensitivity",
    name: "Contrast Sensitivity",
    description: "Evaluate your ability to distinguish objects at low contrast",
    icon: Contrast,
    duration: "5-7 min",
    category: "advanced",
    color: "purple",
    requirements: ["Calibrated display", "Consistent lighting", "No glare"],
  },
  {
    id: "amsler-grid",
    name: "Amsler Grid Test",
    description: "Screen for macular degeneration and vision distortions",
    icon: Grid3x3,
    duration: "2-3 min",
    category: "specialized",
    color: "orange",
    requirements: ["Cover one eye at a time", "Proper distance", "Good focus"],
  },
  {
    id: "near-vision",
    name: "Near Vision Test",
    description: "Assess your reading vision and close-up clarity",
    icon: Search,
    duration: "3-5 min",
    category: "basic",
    color: "indigo",
    requirements: [
      "Reading glasses if needed",
      "Good lighting",
      "Comfortable position",
    ],
  },
  {
    id: "comprehensive",
    name: "Comprehensive Screening",
    description: "Complete all tests with eye tracking analysis",
    icon: Zap,
    duration: "20-30 min",
    category: "comprehensive",
    color: "red",
    requirements: [
      "Camera access",
      "Quiet environment",
      "30 minutes uninterrupted",
    ],
  },
];

const categories = [
  { value: "all", label: "All Tests" },
  { value: "basic", label: "Basic Tests" },
  { value: "advanced", label: "Advanced" },
  { value: "specialized", label: "Specialized" },
  { value: "comprehensive", label: "Comprehensive" },
];

export default function VisionTestsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredTests = visionTests.filter(
    (test) => selectedCategory === "all" || test.category === selectedCategory
  );

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-100 dark:bg-blue-900/20 text-blue-600",
      green: "bg-green-100 dark:bg-green-900/20 text-green-600",
      purple: "bg-purple-100 dark:bg-purple-900/20 text-purple-600",
      orange: "bg-orange-100 dark:bg-orange-900/20 text-orange-600",
      indigo: "bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600",
      red: "bg-red-100 dark:bg-red-900/20 text-red-600",
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
          Vision Tests
        </h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Choose a test to assess different aspects of your vision
        </p>
      </div>

      {/* Info Banner */}
      <Card className="bg-blue-50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900 dark:text-blue-100">
            <Info className="h-5 w-5" />
            Before You Begin
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
            <li>
              • Ensure you're in a well-lit room with minimal glare on your
              screen
            </li>
            <li>• Position yourself at arm's length from your device</li>
            <li>• Wear your glasses or contacts if you normally use them</li>
            <li>• Take breaks between tests to avoid eye strain</li>
          </ul>
        </CardContent>
      </Card>

      {/* Category Tabs */}
      <Tabs
        value={selectedCategory}
        onValueChange={setSelectedCategory}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-5">
          {categories.map((category) => (
            <TabsTrigger key={category.value} value={category.value}>
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTests.map((test) => {
              const Icon = test.icon;
              const colorClasses = getColorClasses(test.color);

              return (
                <Card
                  key={test.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div
                        className={`h-12 w-12 rounded-lg flex items-center justify-center ${colorClasses}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {test.duration}
                      </Badge>
                    </div>
                    <CardTitle className="mt-4">{test.name}</CardTitle>
                    <CardDescription>{test.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium mb-2">
                          Requirements:
                        </p>
                        <ul className="text-xs text-neutral-600 dark:text-neutral-400 space-y-1">
                          {test.requirements.map((req, index) => (
                            <li key={index}>• {req}</li>
                          ))}
                        </ul>
                      </div>
                      <Link href={`/patient/tests/${test.id}`}>
                        <Button className="w-full">
                          Start Test
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Test History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Test History</CardTitle>
          <CardDescription>Your last 5 completed tests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-neutral-100 dark:bg-neutral-800" />
                  <div>
                    <p className="text-sm font-medium">Visual Acuity Test</p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      2 days ago • Normal results
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  View Report
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
