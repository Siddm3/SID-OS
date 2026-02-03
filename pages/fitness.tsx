import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { AppData, WeightEntry, formatDate } from '@/lib/storage';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, Target, Calendar, Apple } from 'lucide-react';

interface FitnessProps {
  appData: AppData;
  updateData: (data: AppData) => void;
}

export default function Fitness({ appData, updateData }: FitnessProps) {
  const [newWeight, setNewWeight] = useState('');
  
  const { currentWeight, targetWeight, startDate } = appData.userProfile;
  
  const addWeightEntry = () => {
    if (!newWeight || isNaN(parseFloat(newWeight))) return;
    
    const entry: WeightEntry = {
      date: new Date().toISOString().split('T')[0],
      weight: parseFloat(newWeight),
    };
    
    const updatedData = {
      ...appData,
      weightEntries: [...appData.weightEntries, entry],
      userProfile: {
        ...appData.userProfile,
        currentWeight: parseFloat(newWeight),
      },
    };
    
    updateData(updatedData);
    setNewWeight('');
  };

  const latestWeight = appData.weightEntries.length > 0 
    ? appData.weightEntries[appData.weightEntries.length - 1].weight 
    : currentWeight;
  
  const weightLost = currentWeight - latestWeight;
  const totalWeightToLose = currentWeight - targetWeight;
  const progressPercentage = Math.min((weightLost / totalWeightToLose) * 100, 100);
  
  const startDateObj = new Date(startDate);
  const endDate = new Date(startDateObj);
  endDate.setMonth(endDate.getMonth() + 6);
  
  const today = new Date();
  const totalDays = Math.floor((endDate.getTime() - startDateObj.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.floor((today.getTime() - startDateObj.getTime()) / (1000 * 60 * 60 * 24));
  const daysRemaining = totalDays - daysPassed;
  
  const chartData = appData.weightEntries
    .slice(-30)
    .map(entry => ({
      date: formatDate(entry.date),
      weight: entry.weight,
    }));

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Fitness Tracker</h1>
        <p className="text-muted-foreground text-lg">
          Weight loss journey: 110kg → 85kg in 6 months
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Weight</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{latestWeight.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground mt-1">
              {weightLost > 0 ? `-${weightLost.toFixed(1)} kg` : 'Start tracking'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Target Weight</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{targetWeight} kg</div>
            <p className="text-xs text-muted-foreground mt-1">
              {(latestWeight - targetWeight).toFixed(1)} kg to go
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progress</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{progressPercentage.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Of total goal achieved
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Days Remaining</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{Math.max(daysRemaining, 0)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Until {endDate.toLocaleDateString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardHeader>
          <CardTitle>Weight Loss Progress</CardTitle>
          <CardDescription>
            {latestWeight.toFixed(1)} kg / {targetWeight} kg target
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={progressPercentage} className="h-6 mb-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Start: {currentWeight} kg</span>
            <span>Current: {latestWeight.toFixed(1)} kg</span>
            <span>Target: {targetWeight} kg</span>
          </div>
        </CardContent>
      </Card>

      {/* Weight Entry */}
      <Card>
        <CardHeader>
          <CardTitle>Log Weight</CardTitle>
          <CardDescription>Track your weekly progress</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input
              type="number"
              placeholder="Enter weight in kg"
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
              step="0.1"
              className="flex-1"
            />
            <Button onClick={addWeightEntry}>Add Entry</Button>
          </div>
        </CardContent>
      </Card>

      {/* Weight Chart */}
      {chartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Weight Trend (Last 30 Days)</CardTitle>
            <CardDescription>Visual progress over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    domain={[targetWeight - 5, currentWeight + 5]}
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Weight History */}
      <Card>
        <CardHeader>
          <CardTitle>Weight History</CardTitle>
          <CardDescription>All recorded entries</CardDescription>
        </CardHeader>
        <CardContent>
          {appData.weightEntries.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No weight entries yet. Start tracking to see your progress!
            </p>
          ) : (
            <div className="space-y-2">
              {appData.weightEntries
                .slice()
                .reverse()
                .map((entry, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 rounded-lg bg-muted/50"
                  >
                    <span className="font-medium">{formatDate(entry.date)}</span>
                    <span className="font-bold">{entry.weight.toFixed(1)} kg</span>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Nutrition Reminder */}
      <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Apple className="h-5 w-5 text-green-600 dark:text-green-500" />
            <CardTitle className="text-green-700 dark:text-green-400">
              Nutrition Target
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-green-800 dark:text-green-300 mb-4">
            Daily protein goal: <strong>140-160g</strong>
          </p>
          <ul className="space-y-2 text-green-800 dark:text-green-300 text-sm">
            <li>• High protein breakfast (eggs, Greek yogurt)</li>
            <li>• Lean protein with each meal</li>
            <li>• Post-workout protein shake</li>
            <li>• Track macros consistently</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
