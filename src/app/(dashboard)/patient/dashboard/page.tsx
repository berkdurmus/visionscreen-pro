"use client";

import { useState, useEffect } from "react";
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
import {
  Eye,
  FileText,
  Clock,
  ArrowRight,
  TestTube,
  Calendar,
  Activity,
  AlertCircle,
} from "lucide-react";
import { format } from "date-fns";

// Mock data - replace with real API calls
const mockStats = {
  totalTests: 12,
  lastTestDate: new Date(2024, 0, 15),
  upcomingAppointment: {
    date: new Date(2024, 1, 1),
    clinic: "Vision Care Center",
  },
  recentReports: 3,
};

const mockRecentTests = [
  {
    id: "1",
    type: "Visual Acuity",
    date: new Date(2024, 0, 15),
    status: "completed",
    result: "Normal",
  },
  {
    id: "2",
    type: "Color Vision",
    date: new Date(2024, 0, 10),
    status: "completed",
    result: "Normal",
  },
  {
    id: "3",
    type: "Contrast Sensitivity",
    date: new Date(2024, 0, 5),
    status: "completed",
    result: "Mild Issue",
  },
];

export default function PatientDashboard() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning");
    } else if (hour < 18) {
      setGreeting("Good afternoon");
    } else {
      setGreeting("Good evening");
    }
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
          {greeting}, John
        </h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          Here's an overview of your vision health
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TestTube className="h-5 w-5 text-blue-600" />
              Start New Test
            </CardTitle>
            <CardDescription>
              Take a comprehensive vision screening
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/patient/tests">
              <Button className="w-full">
                Begin Test
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-green-600" />
              Recent Reports
            </CardTitle>
            <CardDescription>
              {mockStats.recentReports} reports available
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/patient/reports">
              <Button variant="outline" className="w-full">
                View Reports
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              Next Appointment
            </CardTitle>
            <CardDescription>
              {format(mockStats.upcomingAppointment.date, "MMM d, yyyy")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {mockStats.upcomingAppointment.clinic}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Total Tests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalTests}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Last Test</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {format(mockStats.lastTestDate, "MMM d")}
            </div>
            <p className="text-xs text-muted-foreground">
              {format(mockStats.lastTestDate, "yyyy")}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">
              Vision Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-600" />
              <span className="text-lg font-semibold text-green-600">Good</span>
            </div>
            <p className="text-xs text-muted-foreground">Overall health</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              <span className="text-lg font-semibold">1</span>
            </div>
            <p className="text-xs text-muted-foreground">Follow-up needed</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Tests */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Vision Tests</CardTitle>
          <CardDescription>Your latest screening results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRecentTests.map((test) => (
              <div
                key={test.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{test.type}</p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {format(test.date, "MMM d, yyyy")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge
                    variant={test.result === "Normal" ? "default" : "secondary"}
                    className={
                      test.result === "Normal"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
                    }
                  >
                    {test.result}
                  </Badge>
                  <Link href={`/patient/reports/${test.id}`}>
                    <Button variant="ghost" size="sm">
                      View Details
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <Link href="/patient/tests">
              <Button variant="outline" className="w-full">
                View All Tests
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Health Tips */}
      <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/10 dark:to-purple-900/10 border-indigo-200 dark:border-indigo-800">
        <CardHeader>
          <CardTitle>Vision Health Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span className="text-sm">
                Take regular breaks when using screens (20-20-20 rule)
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span className="text-sm">
                Ensure proper lighting when reading or working
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span className="text-sm">
                Wear UV-protective sunglasses outdoors
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span className="text-sm">
                Schedule regular eye exams with your eye care provider
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
