import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Target, Flame, TrendingUp, Zap } from 'lucide-react';

interface StatsProps {
  dailyScore: number;
  weeklyAverage: number;
  streak: number;
  internshipCompletion: number;
  fitnessCompletion: number;
  genaiCompletion: number;
  brdrCompletion: number;
}

export default function DashboardStats({
  dailyScore,
  weeklyAverage,
  streak,
  internshipCompletion,
  fitnessCompletion,
  genaiCompletion,
  brdrCompletion,
}: StatsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
      {/* Daily Score */}
      <Card className="border-l-4 border-l-primary">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Today's Score</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{dailyScore}/4</div>
          <p className="text-xs text-muted-foreground mt-1">
            Pillars completed today
          </p>
        </CardContent>
      </Card>

      {/* Weekly Average */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Weekly Avg</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{weeklyAverage.toFixed(1)}/4</div>
          <p className="text-xs text-muted-foreground mt-1">
            Last 7 days average
          </p>
        </CardContent>
      </Card>

      {/* Streak */}
      <Card className="border-l-4 border-l-orange-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
          <Flame className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{streak}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {streak === 1 ? 'day' : 'days'} of consistency
          </p>
        </CardContent>
      </Card>

      {/* Performance Score */}
      <Card className="border-l-4 border-l-green-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overall Score</CardTitle>
          <Zap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            {Math.round((internshipCompletion + fitnessCompletion + genaiCompletion + brdrCompletion) / 4)}%
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            30-day completion rate
          </p>
        </CardContent>
      </Card>

      {/* Pillar Progress Bars */}
      <Card className="md:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle>Pillar Performance (30 Days)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Internship</span>
              <span className="text-muted-foreground">{internshipCompletion}%</span>
            </div>
            <Progress value={internshipCompletion} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Fitness</span>
              <span className="text-muted-foreground">{fitnessCompletion}%</span>
            </div>
            <Progress value={fitnessCompletion} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">GenAI Course</span>
              <span className="text-muted-foreground">{genaiCompletion}%</span>
            </div>
            <Progress value={genaiCompletion} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">BRDR Business</span>
              <span className="text-muted-foreground">{brdrCompletion}%</span>
            </div>
            <Progress value={brdrCompletion} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
