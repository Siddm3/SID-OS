import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppData, BRDRTask, formatDate } from '@/lib/storage';
import { CheckCircle2, Circle, Briefcase, Send, FileCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BRDRProps {
  appData: AppData;
  updateData: (data: AppData) => void;
}

export default function BRDR({ appData, updateData }: BRDRProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayTask = appData.brdrTasks.find(t => t.date === today);
  
  const completedDeliverables = appData.brdrTasks.filter(t => t.clientDeliverable).length;
  const completedOutreach = appData.brdrTasks.filter(t => t.outreach).length;
  const completedAdmin = appData.brdrTasks.filter(t => t.admin).length;
  const totalDays = appData.brdrTasks.length;

  const toggleTask = (field: 'clientDeliverable' | 'outreach' | 'admin') => {
    const currentValue = todayTask?.[field] || false;
    
    if (todayTask) {
      const updatedTasks = appData.brdrTasks.map(t =>
        t.date === today ? { ...t, [field]: !currentValue } : t
      );
      updateData({ ...appData, brdrTasks: updatedTasks });
    } else {
      const newTask: BRDRTask = {
        date: today,
        clientDeliverable: false,
        outreach: false,
        admin: false,
        [field]: true,
      };
      updateData({
        ...appData,
        brdrTasks: [...appData.brdrTasks, newTask],
      });
    }
  };

  const isSaturday = new Date().getDay() === 6;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">BRDR Business</h1>
        <p className="text-muted-foreground text-lg">
          Entertainment business execution tracker
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deliverables</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{completedDeliverables}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Client work shipped
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outreach</CardTitle>
            <Send className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{completedOutreach}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Outreach campaigns done
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admin Tasks</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{completedAdmin}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Administrative work
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Saturday Deep Work Alert */}
      {isSaturday && (
        <Card className="bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-purple-600 dark:text-purple-500" />
              <CardTitle className="text-purple-700 dark:text-purple-400">
                Saturday Deep Work Day
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-purple-800 dark:text-purple-300 mb-4">
              <strong>Major projects day!</strong> Use this time for:
            </p>
            <ul className="space-y-2 text-purple-800 dark:text-purple-300 text-sm">
              <li>• Strategic planning and quarterly reviews</li>
              <li>• Large client deliverables</li>
              <li>• Content creation (videos, campaigns)</li>
              <li>• Business development</li>
              <li>• Team coordination and meetings</li>
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Daily Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Today's BRDR Tasks</CardTitle>
          <CardDescription>8:00 - 9:00 PM Execution Block</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <button
            onClick={() => toggleTask('clientDeliverable')}
            className={cn(
              "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
              todayTask?.clientDeliverable
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            )}
          >
            {todayTask?.clientDeliverable ? (
              <CheckCircle2 className="h-6 w-6 text-primary" />
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground" />
            )}
            <div className="flex-1 text-left">
              <div className="font-semibold">Client Deliverable Shipped</div>
              <div className="text-sm text-muted-foreground">
                Content, edits, or project milestone completed
              </div>
            </div>
          </button>

          <button
            onClick={() => toggleTask('outreach')}
            className={cn(
              "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
              todayTask?.outreach
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            )}
          >
            {todayTask?.outreach ? (
              <CheckCircle2 className="h-6 w-6 text-primary" />
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground" />
            )}
            <div className="flex-1 text-left">
              <div className="font-semibold">Outreach Done</div>
              <div className="text-sm text-muted-foreground">
                Cold emails, networking, partnerships
              </div>
            </div>
          </button>

          <button
            onClick={() => toggleTask('admin')}
            className={cn(
              "w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all",
              todayTask?.admin
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            )}
          >
            {todayTask?.admin ? (
              <CheckCircle2 className="h-6 w-6 text-primary" />
            ) : (
              <Circle className="h-6 w-6 text-muted-foreground" />
            )}
            <div className="flex-1 text-left">
              <div className="font-semibold">Admin Tasks</div>
              <div className="text-sm text-muted-foreground">
                Invoicing, scheduling, emails, organization
              </div>
            </div>
          </button>
        </CardContent>
      </Card>

      {/* Task History */}
      <Card>
        <CardHeader>
          <CardTitle>Execution History</CardTitle>
          <CardDescription>Your business progress</CardDescription>
        </CardHeader>
        <CardContent>
          {appData.brdrTasks.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No BRDR tasks logged yet. Start tracking your business execution!
            </p>
          ) : (
            <div className="space-y-3">
              {appData.brdrTasks
                .slice()
                .reverse()
                .map((task, index) => {
                  const tasksCompleted = [
                    task.clientDeliverable,
                    task.outreach,
                    task.admin,
                  ].filter(Boolean).length;

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          {task.clientDeliverable && (
                            <FileCheck className="h-4 w-4 text-primary" />
                          )}
                          {task.outreach && (
                            <Send className="h-4 w-4 text-primary" />
                          )}
                          {task.admin && (
                            <Briefcase className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        <span className="font-semibold">
                          {formatDate(task.date)}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {tasksCompleted}/3 tasks
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Business Tips */}
      <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-orange-600 dark:text-orange-500" />
            <CardTitle className="text-orange-700 dark:text-orange-400">
              Execution Principles
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-orange-800 dark:text-orange-300 text-sm">
            <li>• Ship daily, even if it's small</li>
            <li>• Quality over quantity on deliverables</li>
            <li>• Consistent outreach builds momentum</li>
            <li>• Admin tasks prevent future chaos</li>
            <li>• Saturday = time for big projects</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
