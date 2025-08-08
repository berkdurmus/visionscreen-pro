"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, EyeOff, Check, X, ArrowRight, RotateCcw } from "lucide-react";
import { toast } from "sonner";

// Snellen chart letters
const LETTERS = ["E", "F", "P", "T", "O", "Z", "L", "P", "E", "D"];

// Visual acuity levels (20/x format)
const ACUITY_LEVELS = [
  { level: 200, size: 120, label: "20/200" },
  { level: 100, size: 90, label: "20/100" },
  { level: 70, size: 70, label: "20/70" },
  { level: 50, size: 50, label: "20/50" },
  { level: 40, size: 40, label: "20/40" },
  { level: 30, size: 30, label: "20/30" },
  { level: 25, size: 25, label: "20/25" },
  { level: 20, size: 20, label: "20/20" },
  { level: 15, size: 15, label: "20/15" },
  { level: 10, size: 10, label: "20/10" },
];

type TestEye = "left" | "right" | "both";
type TestPhase = "instructions" | "calibration" | "testing" | "results";

export default function VisualAcuityTest() {
  const router = useRouter();
  const [phase, setPhase] = useState<TestPhase>("instructions");
  const [currentEye, setCurrentEye] = useState<TestEye>("right");
  const [currentLevel, setCurrentLevel] = useState(0);
  const [currentLetter, setCurrentLetter] = useState("");
  const [userInput, setUserInput] = useState("");
  const [results, setResults] = useState({
    right: { level: 0, label: "" },
    left: { level: 0, label: "" },
    both: { level: 0, label: "" },
  });
  const [attempts, setAttempts] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    if (phase === "testing") {
      generateNewLetter();
    }
  }, [phase, currentLevel]);

  const generateNewLetter = () => {
    const randomLetter = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    setCurrentLetter(randomLetter);
    setUserInput("");
  };

  const startTest = () => {
    setPhase("calibration");
  };

  const startTesting = () => {
    setPhase("testing");
    setCurrentLevel(0);
    setAttempts(0);
    setCorrectCount(0);
  };

  const handleLetterInput = (letter: string) => {
    setUserInput(letter);
    const isCorrect = letter === currentLetter;

    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    setAttempts((prev) => prev + 1);

    // Move to next level after 3 attempts
    if (attempts >= 2) {
      const accuracy = (correctCount + (isCorrect ? 1 : 0)) / 3;

      if (accuracy >= 0.67) {
        // Move to next level if accuracy is good
        if (currentLevel < ACUITY_LEVELS.length - 1) {
          setCurrentLevel((prev) => prev + 1);
          setAttempts(0);
          setCorrectCount(0);
          generateNewLetter();
        } else {
          // Completed all levels successfully
          completeEyeTest(ACUITY_LEVELS[currentLevel]);
        }
      } else {
        // Failed current level, record previous level
        const resultLevel =
          currentLevel > 0 ? ACUITY_LEVELS[currentLevel - 1] : ACUITY_LEVELS[0];
        completeEyeTest(resultLevel);
      }
    } else {
      setTimeout(generateNewLetter, 1000);
    }
  };

  const completeEyeTest = (level: (typeof ACUITY_LEVELS)[0]) => {
    setResults((prev) => ({
      ...prev,
      [currentEye]: { level: level.level, label: level.label },
    }));

    // Move to next eye or complete test
    if (currentEye === "right") {
      setCurrentEye("left");
      setCurrentLevel(0);
      setAttempts(0);
      setCorrectCount(0);
      toast.success("Right eye test completed. Now testing left eye.");
    } else if (currentEye === "left") {
      setCurrentEye("both");
      setCurrentLevel(0);
      setAttempts(0);
      setCorrectCount(0);
      toast.success("Left eye test completed. Now testing both eyes.");
    } else {
      setPhase("results");
      saveResults();
    }
  };

  const saveResults = async () => {
    // TODO: Save results to database
    toast.success("Test completed successfully!");
  };

  const getCurrentSize = () => {
    return ACUITY_LEVELS[currentLevel].size;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Visual Acuity Test</h1>
        <p className="text-neutral-600 dark:text-neutral-400 mt-2">
          Test the sharpness and clarity of your vision
        </p>
      </div>

      {/* Instructions Phase */}
      {phase === "instructions" && (
        <Card>
          <CardHeader>
            <CardTitle>Test Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <h3 className="font-semibold">Before you begin:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>
                    Position yourself approximately 20 feet (6 meters) from your
                    screen
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>Ensure good lighting with no glare on the screen</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>
                    Wear your glasses or contacts if you normally use them
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>Cover one eye when instructed (don't press on it)</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">How the test works:</h3>
              <ol className="space-y-2 text-sm list-decimal list-inside">
                <li>Letters will appear on screen in decreasing sizes</li>
                <li>Click the letter you see from the options below</li>
                <li>We'll test each eye separately, then both together</li>
                <li>The test takes about 5-10 minutes</li>
              </ol>
            </div>

            <Button onClick={startTest} className="w-full">
              Start Test
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Calibration Phase */}
      {phase === "calibration" && (
        <Card>
          <CardHeader>
            <CardTitle>Screen Calibration</CardTitle>
            <CardDescription>
              Please adjust your distance from the screen
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="aspect-video bg-neutral-100 dark:bg-neutral-800 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl font-bold">E</div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  This letter should appear about 3.5 inches (9 cm) tall
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm">
                Hold a credit card vertically next to the letter 'E' above. The
                letter should be approximately the height of the card.
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Adjust your distance from the screen until the sizing matches.
              </p>
            </div>

            <Button onClick={startTesting} className="w-full">
              Calibration Complete - Begin Test
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Testing Phase */}
      {phase === "testing" && (
        <div className="space-y-6">
          {/* Current Eye Indicator */}
          <div className="flex justify-center gap-8">
            <div
              className={`flex items-center gap-2 ${
                currentEye === "right" ? "text-blue-600" : "text-neutral-400"
              }`}
            >
              <Eye className="h-5 w-5" />
              <span className="font-medium">Right Eye</span>
              {currentEye === "left" && <EyeOff className="h-5 w-5" />}
            </div>
            <div
              className={`flex items-center gap-2 ${
                currentEye === "left" ? "text-blue-600" : "text-neutral-400"
              }`}
            >
              {currentEye === "right" && <EyeOff className="h-5 w-5" />}
              <Eye className="h-5 w-5" />
              <span className="font-medium">Left Eye</span>
            </div>
            <div
              className={`flex items-center gap-2 ${
                currentEye === "both" ? "text-blue-600" : "text-neutral-400"
              }`}
            >
              <Eye className="h-5 w-5" />
              <span className="font-medium">Both Eyes</span>
              <Eye className="h-5 w-5" />
            </div>
          </div>

          {/* Test Display */}
          <Card>
            <CardContent className="p-12">
              <div className="aspect-video flex items-center justify-center">
                <div
                  className="font-bold transition-all duration-300"
                  style={{ fontSize: `${getCurrentSize()}px` }}
                >
                  {currentLetter}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Letter Selection */}
          <Card>
            <CardHeader>
              <CardTitle>What letter do you see?</CardTitle>
              <CardDescription>
                Current level: {ACUITY_LEVELS[currentLevel].label} • Attempt{" "}
                {attempts + 1} of 3
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-3">
                {LETTERS.map((letter) => (
                  <Button
                    key={letter}
                    variant={userInput === letter ? "default" : "outline"}
                    size="lg"
                    onClick={() => handleLetterInput(letter)}
                    disabled={userInput !== ""}
                    className="text-xl font-bold"
                  >
                    {letter}
                  </Button>
                ))}
              </div>

              <Button
                variant="ghost"
                className="w-full mt-4"
                onClick={() => handleLetterInput("?")}
                disabled={userInput !== ""}
              >
                I cannot see the letter clearly
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Results Phase */}
      {phase === "results" && (
        <Card>
          <CardHeader>
            <CardTitle>Test Results</CardTitle>
            <CardDescription>Your visual acuity measurements</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex justify-center mb-2">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                  Right Eye
                </p>
                <p className="text-2xl font-bold">{results.right.label}</p>
              </div>

              <div className="text-center p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex justify-center mb-2">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                  Left Eye
                </p>
                <p className="text-2xl font-bold">{results.left.label}</p>
              </div>

              <div className="text-center p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                <div className="flex justify-center mb-2 gap-1">
                  <Eye className="h-8 w-8 text-blue-600" />
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                  Both Eyes
                </p>
                <p className="text-2xl font-bold">{results.both.label}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">What your results mean:</h3>
              <div className="space-y-2 text-sm">
                <p>• 20/20 vision is considered normal visual acuity</p>
                <p>
                  • 20/40 or better is typically required for driving without
                  correction
                </p>
                <p>
                  • Results worse than 20/40 may indicate you need vision
                  correction
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Important:</strong> This is a screening test only. For a
                comprehensive eye exam and accurate prescription, please visit
                an eye care professional.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => router.push("/patient/reports")}
                className="flex-1"
              >
                View Full Report
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/patient/tests")}
                className="flex-1"
              >
                Back to Tests
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
