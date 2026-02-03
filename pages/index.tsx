import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import DashboardStats from '@/components/DashboardStats';
import { 
  AppData, 
  getTodayKPI, 
  updateTodayKPI, 
  calculateDailyScore,
  calculateWeeklyAverage,
  calculateStreak,
  getPillarCompletion 
} from '@/lib/storage';
import { CheckCircle2, Circle, Shield, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HomeProps {
  appData: AppData;
  updateData: (data: AppData) => void;
}

const WEEKDAY_SCHEDULE = [
  { time: '6:00 - 6:20', activity: 'System Boot', pillar: 'Foundation' },
  { time: '6:50 - 8:15', activity: 'Bus Deep Focus (GenAI)', pillar: 'GenAI' },
  { time: '8:30 - 5:30', activity: 'Mercedes Internship', pillar: 'Internship' },
  { time: '6:30 - 7:30', activity: 'Gym Session', pillar: 'Fitness' },
  { time: '8:00 - 9:00', activity: 'BRDR Execution', pillar: 'BRDR' },
  { time: '9:00 - 10:00', activity: 'Wind Down', pillar: 'Recovery' },
  { time: '10:30', activity: 'Sleep', pillar: 'Recovery' },
];

export default function Home({ appData, updateData }: HomeProps) {
  const todayKPI = getTodayKPI(appData);
  const dailyScore = calculateDailyScore(todayKPI);
  const weeklyAverage = calculateWeeklyAverage(appData);
  const streak = calculateStreak(appData);
  
  const internshipCompletion = getPillarCompletion(appData, 'internship');
  const fitnessCompletion = getPillarCompletion(appData, 'fitness');
  const genaiCompletion = getPillarCompletion(appData, 'genai');
  const brdrCompletion = getPillarCompletion(appData, 'brdr');

  const handlePillarToggle = (pillar: 'internship' | 'fitness' | 'genai' | 'brdr') => {
    const current = todayKPI?.[pillar] || false;
    const updatedData = updateTodayKPI(appData, { [pillar]: !current });
    updateData(updatedData);
  };

  const handleNotesChange = (notes: string) => {
    const updatedData = updateTodayKPI(appData, { notes });
    updateData(updatedData);
  };

  const activateBackupTier = (tier: 1 | 2 | 3) => {
    const updatedData = updateTodayKPI(appData, { backupTier: tier });
    updateData(updatedData);
  };

  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const currentTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2 text-gradient">
            SID OS v1.0
          </h1>
          <p className="text-muted-foreground text-lg">
            {currentDay}, {currentTime} — Execution Dashboard
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={todayKPI?.backupTier === 2 ? "default" : "outline"}
            onClick={() => activateBackupTier(2)}
            className="gap-2"
          >
            <Shield className="h-4 w-4" />
            Tier 2 Backup
          </Button>
        </div>
      </div>

      {/* Stats */}
      <DashboardStats
        dailyScore={dailyScore}
        weeklyAverage={weeklyAverage}
        streak={streak}
        internshipCompletion={internshipCompletion}
        fitnessCompletion={fitnessCompletion}
        genaiCompletion={genaiCompletion}
        brdrCompletion={brdrCompletion}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Schedule */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              <CardTitle>Today's Schedule</CardTitle>
            </div>
            <CardDescription>Monday - Friday Structure</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {WEEKDAY_SCHEDULE.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="text-xs font-mono text-muted-foreground whitespace-nowrap mt-0.5">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{item.activity}</div>
                    <div className="text-xs text-muted-foreground">{item.pillar}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Daily KPI Tracker */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Today's KPI Tracker</CardTitle>
            <CardDescription>
              Score: {dailyScore}/4 Pillars Completed
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Internship */}
            <button
              onClick={() => handlePillarToggle('internship')}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
                todayKPI?.internship
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              {todayKPI?.internship ? (
                <CheckCircle2 className="h-6 w-6 text-primary" />
              ) : (
                <Circle className="h-6 w-6 text-muted-foreground" />
              )}
              <div className="flex-1 text-left">
                <div className="font-semibold">Internship</div>
                <div className="text-sm text-muted-foreground">
                  Mercedes 8:30–5:30
                </div>
              </div>
            </button>

            {/* Fitness */}
            <button
              onClick={() => handlePillarToggle('fitness')}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
                todayKPI?.fitness
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              {todayKPI?.fitness ? (
                <CheckCircle2 className="h-6 w-6 text-primary" />
              ) : (
                <Circle className="h-6 w-6 text-muted-foreground" />
              )}
              <div className="flex-1 text-left">
                <div className="font-semibold">Fitness</div>
                <div className="text-sm text-muted-foreground">
                  Gym 6:30–7:30
                </div>
              </div>
            </button>

            {/* GenAI */}
            <button
              onClick={() => handlePillarToggle('genai')}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
                todayKPI?.genai
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              {todayKPI?.genai ? (
                <CheckCircle2 className="h-6 w-6 text-primary" />
              ) : (
                <Circle className="h-6 w-6 text-muted-foreground" />
              )}
              <div className="flex-1 text-left">
                <div className="font-semibold">GenAI Course</div>
                <div className="text-sm text-muted-foreground">
                  Bus Deep Focus 6:50–8:15
                </div>
              </div>
            </button>

            {/* BRDR */}
            <button
              onClick={() => handlePillarToggle('brdr')}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
                todayKPI?.brdr
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              {todayKPI?.brdr ? (
                <CheckCircle2 className="h-6 w-6 text-primary" />
              ) : (
                <Circle className="h-6 w-6 text-muted-foreground" />
              )}
              <div className="flex-1 text-left">
                <div className="font-semibold">BRDR Business</div>
                <div className="text-sm text-muted-foreground">
                  Execution 8:00–9:00
                </div>
              </div>
            </button>

            {/* Notes */}
            <div className="pt-4 border-t">
              <label className="text-sm font-medium mb-2 block">
                Daily Notes
              </label>
              <Textarea
                placeholder="What happened today? Any wins or challenges?"
                value={todayKPI?.notes || ''}
                onChange={(e) => handleNotesChange(e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Backup Protocol Alert */}
      {todayKPI?.backupTier === 2 && (
        <Card className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-500">
              <Shield className="h-5 w-5" />
              Tier 2 Backup Day Active
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-yellow-800 dark:text-yellow-400 mb-4">
              <strong>You are still winning!</strong> Minimum output protocol:
            </p>
            <ul className="space-y-2 text-yellow-800 dark:text-yellow-400">
              <li>✓ GenAI on bus</li>
              <li>✓ Walk instead of gym</li>
              <li>✓ One BRDR action</li>
              <li>✓ Sleep on time</li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
