import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppData } from '@/lib/storage';

interface ScheduleProps {
  appData: AppData;
}

const WEEKDAY_SCHEDULE = [
  { time: '6:00 - 6:20', activity: 'System Boot', description: 'Wake up, hydrate, morning routine' },
  { time: '6:50 - 8:15', activity: 'Bus Deep Focus', description: 'GenAI Course learning on commute' },
  { time: '8:30 - 5:30', activity: 'Mercedes Internship', description: 'Full workday execution' },
  { time: '6:30 - 7:30', activity: 'Gym Session', description: 'Weight training + cardio' },
  { time: '8:00 - 9:00', activity: 'BRDR Execution', description: 'Business tasks, client work' },
  { time: '9:00 - 10:00', activity: 'Wind Down', description: 'Shower, dinner, relaxation' },
  { time: '10:30', activity: 'Sleep', description: 'Lights out, recovery mode' },
];

const SATURDAY_SCHEDULE = [
  { time: '7:00 - 9:00', activity: 'Deep Work Block', description: 'BRDR major projects' },
  { time: '9:30 - 12:00', activity: 'GenAI Catch-Up', description: 'Course modules, practice' },
  { time: '1:00 - 2:30', activity: 'Gym + Recovery', description: 'Extended training session' },
  { time: '3:00 - 6:00', activity: 'Personal Projects', description: 'Creative time, exploration' },
  { time: 'Evening', activity: 'Social / Rest', description: 'Recharge, connect with friends' },
];

const SUNDAY_SCHEDULE = [
  { time: '9:00 - 11:00', activity: 'Weekly Review', description: 'Analyze wins, failures, adjustments' },
  { time: '11:30 - 1:00', activity: 'Weekly Planning', description: 'Set priorities for next week' },
  { time: '2:00 - 4:00', activity: 'Light GenAI', description: 'Optional learning, no pressure' },
  { time: 'Evening', activity: 'Complete Rest', description: 'Meal prep, relaxation, early sleep' },
];

export default function Schedule({ appData }: ScheduleProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Weekly Schedule</h1>
        <p className="text-muted-foreground text-lg">
          Your 6-month execution system timetable
        </p>
      </div>

      {/* Monday - Friday */}
      <Card>
        <CardHeader className="bg-primary/5">
          <CardTitle className="text-2xl">Monday - Friday</CardTitle>
          <CardDescription>Core Weekday Structure</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-semibold">Time</th>
                  <th className="text-left p-4 font-semibold">Activity</th>
                  <th className="text-left p-4 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {WEEKDAY_SCHEDULE.map((item, index) => (
                  <tr key={index} className="border-t hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-mono text-sm text-muted-foreground whitespace-nowrap">
                      {item.time}
                    </td>
                    <td className="p-4 font-semibold">{item.activity}</td>
                    <td className="p-4 text-muted-foreground">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Saturday */}
      <Card>
        <CardHeader className="bg-blue-500/5">
          <CardTitle className="text-2xl">Saturday</CardTitle>
          <CardDescription>Deep Work & Catch-Up Day</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-semibold">Time</th>
                  <th className="text-left p-4 font-semibold">Activity</th>
                  <th className="text-left p-4 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {SATURDAY_SCHEDULE.map((item, index) => (
                  <tr key={index} className="border-t hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-mono text-sm text-muted-foreground whitespace-nowrap">
                      {item.time}
                    </td>
                    <td className="p-4 font-semibold">{item.activity}</td>
                    <td className="p-4 text-muted-foreground">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Sunday */}
      <Card>
        <CardHeader className="bg-green-500/5">
          <CardTitle className="text-2xl">Sunday</CardTitle>
          <CardDescription>Review, Planning & Rest</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-semibold">Time</th>
                  <th className="text-left p-4 font-semibold">Activity</th>
                  <th className="text-left p-4 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {SUNDAY_SCHEDULE.map((item, index) => (
                  <tr key={index} className="border-t hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-mono text-sm text-muted-foreground whitespace-nowrap">
                      {item.time}
                    </td>
                    <td className="p-4 font-semibold">{item.activity}</td>
                    <td className="p-4 text-muted-foreground">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Timeline View */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Timeline (Weekdays)</CardTitle>
          <CardDescription>Visual representation of your day</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {WEEKDAY_SCHEDULE.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-primary"></div>
                  {index < WEEKDAY_SCHEDULE.length - 1 && (
                    <div className="w-0.5 h-16 bg-primary/30"></div>
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-sm text-muted-foreground">
                      {item.time}
                    </span>
                    <span className="font-semibold">{item.activity}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
