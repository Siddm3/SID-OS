import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { AppData, GenAIProgress, formatDate } from '@/lib/storage';
import { BookOpen, CheckCircle2, Circle, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GenAIProps {
  appData: AppData;
  updateData: (data: AppData) => void;
}

export default function GenAI({ appData, updateData }: GenAIProps) {
  const [courseProgress, setCourseProgress] = useState('');
  const [learnings, setLearnings] = useState('');
  
  const today = new Date().toISOString().split('T')[0];
  const todayProgress = appData.genaiProgress.find(p => p.date === today);
  
  const averageProgress = appData.genaiProgress.length > 0
    ? appData.genaiProgress.reduce((sum, p) => sum + p.progress, 0) / appData.genaiProgress.length
    : 0;
    
  const completedDays = appData.genaiProgress.filter(p => p.completed).length;
  const totalDays = appData.genaiProgress.length;
  const completionRate = totalDays > 0 ? (completedDays / totalDays) * 100 : 0;

  const toggleDailyCompletion = () => {
    const isCompleted = todayProgress?.completed || false;
    
    if (todayProgress) {
      const updatedProgress = appData.genaiProgress.map(p =>
        p.date === today ? { ...p, completed: !isCompleted } : p
      );
      updateData({ ...appData, genaiProgress: updatedProgress });
    } else {
      const newProgress: GenAIProgress = {
        date: today,
        completed: true,
        progress: 0,
        learnings: '',
      };
      updateData({
        ...appData,
        genaiProgress: [...appData.genaiProgress, newProgress],
      });
    }
  };

  const saveTodayLearning = () => {
    const progressValue = parseFloat(courseProgress) || 0;
    
    if (todayProgress) {
      const updatedProgress = appData.genaiProgress.map(p =>
        p.date === today
          ? { ...p, progress: progressValue, learnings }
          : p
      );
      updateData({ ...appData, genaiProgress: updatedProgress });
    } else {
      const newProgress: GenAIProgress = {
        date: today,
        completed: false,
        progress: progressValue,
        learnings,
      };
      updateData({
        ...appData,
        genaiProgress: [...appData.genaiProgress, newProgress],
      });
    }
    
    setCourseProgress('');
    setLearnings('');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">GenAI Course</h1>
        <p className="text-muted-foreground text-lg">
          Bus deep focus learning tracker
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{averageProgress.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Average course completion
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{completionRate.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              {completedDays} of {totalDays} days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalDays}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Learning sessions logged
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Learning */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Bus Session</CardTitle>
          <CardDescription>6:50 - 8:15 AM Deep Focus</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <button
            onClick={toggleDailyCompletion}
            className={cn(
              "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
              todayProgress?.completed
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            )}
          >
            {todayProgress?.completed ? (
              <CheckCircle2 className="h-6 w-6 text-primary" />
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground" />
            )}
            <div className="flex-1 text-left">
              <div className="font-semibold">Bus Learning Session Completed</div>
              <div className="text-sm text-muted-foreground">
                Mark today's GenAI study session as done
              </div>
            </div>
          </button>

          <div className="space-y-2">
            <label className="text-sm font-medium">Course Progress (%)</label>
            <Input
              type="number"
              placeholder="e.g., 45"
              value={courseProgress}
              onChange={(e) => setCourseProgress(e.target.value)}
              min="0"
              max="100"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">What I Learned Today</label>
            <Textarea
              placeholder="Key concepts, insights, aha moments..."
              value={learnings}
              onChange={(e) => setLearnings(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          <Button onClick={saveTodayLearning} className="w-full">
            Save Today's Learning
          </Button>
        </CardContent>
      </Card>

      {/* Current Progress */}
      {todayProgress && (
        <Card>
          <CardHeader>
            <CardTitle>Current Course Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={todayProgress.progress} className="h-4 mb-2" />
            <p className="text-sm text-muted-foreground">
              {todayProgress.progress}% Complete
            </p>
          </CardContent>
        </Card>
      )}

      {/* Learning History */}
      <Card>
        <CardHeader>
          <CardTitle>Learning History</CardTitle>
          <CardDescription>Your GenAI journey</CardDescription>
        </CardHeader>
        <CardContent>
          {appData.genaiProgress.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No learning sessions yet. Start your GenAI journey today!
            </p>
          ) : (
            <div className="space-y-4">
              {appData.genaiProgress
                .slice()
                .reverse()
                .map((entry, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {entry.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground" />
                        )}
                        <span className="font-semibold">
                          {formatDate(entry.date)}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {entry.progress}% Progress
                      </div>
                    </div>
                    
                    {entry.learnings && (
                      <div className="pl-8">
                        <p className="text-sm text-muted-foreground italic">
                          "{entry.learnings}"
                        </p>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-500" />
            <CardTitle className="text-blue-700 dark:text-blue-400">
              Bus Learning Tips
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-blue-800 dark:text-blue-300 text-sm">
            <li>• Download course materials for offline access</li>
            <li>• Use noise-canceling headphones</li>
            <li>• Focus on one concept per session</li>
            <li>• Take quick notes on phone</li>
            <li>• Review weekend learnings on Saturday</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
