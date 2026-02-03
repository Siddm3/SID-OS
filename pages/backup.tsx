import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AppData, updateTodayKPI } from '@/lib/storage';
import { Shield, CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react';

interface BackupProps {
  appData: AppData;
  updateData: (data: AppData) => void;
}

export default function Backup({ appData, updateData }: BackupProps) {
  const today = new Date().toISOString().split('T')[0];
  const todayKPI = appData.dailyKPIs.find(kpi => kpi.date === today);
  const currentTier = todayKPI?.backupTier || 1;

  const setBackupTier = (tier: 1 | 2 | 3) => {
    const updatedData = updateTodayKPI(appData, { backupTier: tier });
    updateData(updatedData);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Backup Protocol</h1>
        <p className="text-muted-foreground text-lg">
          Contingency modes for difficult days
        </p>
      </div>

      {/* Current Status */}
      <Card className="border-2 border-primary">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">Current Mode</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold mb-2">
            Tier {currentTier}
            {currentTier === 1 && ' - Full Execution'}
            {currentTier === 2 && ' - Backup Mode'}
            {currentTier === 3 && ' - Survival Mode'}
          </div>
          <p className="text-muted-foreground">
            {currentTier === 1 && 'Operating at full capacity'}
            {currentTier === 2 && 'Minimum viable output activated'}
            {currentTier === 3 && 'Emergency protocol - just survive today'}
          </p>
        </CardContent>
      </Card>

      {/* Tier Selection */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Tier 1 */}
        <Card
          className={`cursor-pointer transition-all ${
            currentTier === 1
              ? 'border-2 border-green-500 bg-green-50 dark:bg-green-950/20'
              : 'hover:border-green-300'
          }`}
          onClick={() => setBackupTier(1)}
        >
          <CardHeader>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <CardTitle className="text-green-700 dark:text-green-400">
                Tier 1: Normal
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-800 dark:text-green-300 mb-4">
              Full schedule execution
            </p>
            <ul className="space-y-2 text-sm text-green-800 dark:text-green-300">
              <li>✓ All 4 pillars active</li>
              <li>✓ Full timetable</li>
              <li>✓ Maximum output</li>
              <li>✓ Peak performance</li>
            </ul>
            {currentTier !== 1 && (
              <Button
                variant="outline"
                className="w-full mt-4 border-green-500 text-green-700 hover:bg-green-100 dark:hover:bg-green-900"
                onClick={(e) => {
                  e.stopPropagation();
                  setBackupTier(1);
                }}
              >
                Activate Tier 1
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Tier 2 */}
        <Card
          className={`cursor-pointer transition-all ${
            currentTier === 2
              ? 'border-2 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/20'
              : 'hover:border-yellow-300'
          }`}
          onClick={() => setBackupTier(2)}
        >
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <CardTitle className="text-yellow-700 dark:text-yellow-400">
                Tier 2: Backup
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-yellow-800 dark:text-yellow-300 mb-4">
              Bad day minimum output
            </p>
            <ul className="space-y-2 text-sm text-yellow-800 dark:text-yellow-300">
              <li>✓ GenAI on bus only</li>
              <li>✓ Walk instead of gym</li>
              <li>✓ One BRDR action</li>
              <li>✓ Sleep on time</li>
            </ul>
            {currentTier !== 2 && (
              <Button
                variant="outline"
                className="w-full mt-4 border-yellow-500 text-yellow-700 hover:bg-yellow-100 dark:hover:bg-yellow-900"
                onClick={(e) => {
                  e.stopPropagation();
                  setBackupTier(2);
                }}
              >
                Activate Tier 2
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Tier 3 */}
        <Card
          className={`cursor-pointer transition-all ${
            currentTier === 3
              ? 'border-2 border-red-500 bg-red-50 dark:bg-red-950/20'
              : 'hover:border-red-300'
          }`}
          onClick={() => setBackupTier(3)}
        >
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <CardTitle className="text-red-700 dark:text-red-400">
                Tier 3: Survival
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-red-800 dark:text-red-300 mb-4">
              Disaster day protocol
            </p>
            <ul className="space-y-2 text-sm text-red-800 dark:text-red-300">
              <li>✓ Eat clean meals</li>
              <li>✓ Do ONE task only</li>
              <li>✓ Don't break the chain</li>
              <li>✓ Reset tomorrow</li>
            </ul>
            {currentTier !== 3 && (
              <Button
                variant="outline"
                className="w-full mt-4 border-red-500 text-red-700 hover:bg-red-100 dark:hover:bg-red-900"
                onClick={(e) => {
                  e.stopPropagation();
                  setBackupTier(3);
                }}
              >
                Activate Tier 3
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Philosophy */}
      <Card>
        <CardHeader>
          <CardTitle>Backup Protocol Philosophy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Why This Matters</h3>
            <p className="text-muted-foreground">
              Life happens. Bad days are inevitable. The difference between winners and losers 
              isn't avoiding bad days—it's having a protocol to stay in the game when things get tough.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">The Secret</h3>
            <p className="text-muted-foreground">
              <strong>You're still winning if you execute Tier 2.</strong> Consistency beats 
              intensity. A reduced day is infinitely better than a zero day. The backup protocol 
              keeps your momentum alive.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">When to Use Each Tier</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <strong>Tier 1:</strong> Default mode. When you're healthy, energized, and ready to execute.
              </li>
              <li>
                <strong>Tier 2:</strong> Sick, exhausted, stressed, unexpected events. Still showing up.
              </li>
              <li>
                <strong>Tier 3:</strong> Emergency only. Major crisis, severe illness, extreme circumstances.
              </li>
            </ul>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <p className="font-semibold mb-2">Remember:</p>
            <p className="text-sm text-muted-foreground">
              "The best is the enemy of the good. On bad days, good is enough. 
              Tomorrow you'll be back to best."
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Reference */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-3 font-semibold">Element</th>
                  <th className="text-left p-3 font-semibold">Tier 1</th>
                  <th className="text-left p-3 font-semibold">Tier 2</th>
                  <th className="text-left p-3 font-semibold">Tier 3</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-3 font-medium">Internship</td>
                  <td className="p-3">Full 8:30-5:30</td>
                  <td className="p-3">Full 8:30-5:30</td>
                  <td className="p-3">Call in sick if needed</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3 font-medium">Fitness</td>
                  <td className="p-3">Full gym session</td>
                  <td className="p-3 text-yellow-700">Walk instead</td>
                  <td className="p-3 text-red-700">Skip</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3 font-medium">GenAI</td>
                  <td className="p-3">Full bus session</td>
                  <td className="p-3">Bus session only</td>
                  <td className="p-3 text-red-700">Skip</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3 font-medium">BRDR</td>
                  <td className="p-3">Full hour execution</td>
                  <td className="p-3 text-yellow-700">One action only</td>
                  <td className="p-3 text-red-700">Optional</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3 font-medium">Sleep</td>
                  <td className="p-3">10:30 PM</td>
                  <td className="p-3">10:30 PM (strict)</td>
                  <td className="p-3">Early as possible</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
