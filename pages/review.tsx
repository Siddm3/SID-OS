import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { AppData, WeeklyReview, getWeekNumber, formatDate } from '@/lib/storage';
import { FileText, TrendingUp, AlertCircle, Target, Calendar } from 'lucide-react';

interface ReviewProps {
  appData: AppData;
  updateData: (data: AppData) => void;
}

export default function Review({ appData, updateData }: ReviewProps) {
  const today = new Date();
  const currentWeek = getWeekNumber(today);
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  const weekStartDate = weekStart.toISOString().split('T')[0];
  
  const existingReview = appData.weeklyReviews.find(r => r.weekStartDate === weekStartDate);
  
  const [wins, setWins] = useState(existingReview?.wins || '');
  const [failures, setFailures] = useState(existingReview?.failures || '');
  const [fixes, setFixes] = useState(existingReview?.fixes || '');
  const [priorities, setPriorities] = useState(existingReview?.priorities || '');

  const saveReview = () => {
    const review: WeeklyReview = {
      weekStartDate,
      wins,
      failures,
      fixes,
      priorities,
    };
    
    const existingIndex = appData.weeklyReviews.findIndex(
      r => r.weekStartDate === weekStartDate
    );
    
    let updatedReviews;
    if (existingIndex >= 0) {
      updatedReviews = [...appData.weeklyReviews];
      updatedReviews[existingIndex] = review;
    } else {
      updatedReviews = [...appData.weeklyReviews, review];
    }
    
    updateData({
      ...appData,
      weeklyReviews: updatedReviews,
    });
    
    alert('Weekly review saved!');
  };

  const isSunday = today.getDay() === 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Weekly Review</h1>
        <p className="text-muted-foreground text-lg">
          Sunday CEO mode — Reflect & Plan
        </p>
      </div>

      {/* Sunday Alert */}
      {isSunday ? (
        <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-green-600 dark:text-green-500" />
              <CardTitle className="text-green-700 dark:text-green-400">
                It's Sunday — Review Day
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-green-800 dark:text-green-300">
              Perfect timing! Take 30-60 minutes to reflect on your week and set up for success.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600 dark:text-blue-500" />
              <CardTitle className="text-blue-700 dark:text-blue-400">
                Review Available Anytime
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-blue-800 dark:text-blue-300">
              While Sunday is the ideal review day, you can update your weekly review anytime.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Current Week Review Form */}
      <Card>
        <CardHeader className="bg-primary/5">
          <CardTitle className="text-2xl">Week {currentWeek} Review</CardTitle>
          <CardDescription>
            Week of {formatDate(weekStartDate)}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* Wins */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <label className="text-lg font-semibold">Wins of the Week</label>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              What went well? What are you proud of? Big or small victories.
            </p>
            <Textarea
              placeholder="Example: Completed all GenAI modules, hit gym 5 times, shipped major BRDR project..."
              value={wins}
              onChange={(e) => setWins(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          {/* Failures */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <label className="text-lg font-semibold">Failures & Challenges</label>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              What didn't go well? Where did you struggle? Be honest.
            </p>
            <Textarea
              placeholder="Example: Missed 2 gym days, stayed up late 3 nights, procrastinated on outreach..."
              value={failures}
              onChange={(e) => setFailures(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          {/* Fixes */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-5 w-5 text-orange-600" />
              <label className="text-lg font-semibold">Fixes for Next Week</label>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              Based on failures, what will you change? Specific actions.
            </p>
            <Textarea
              placeholder="Example: Prep gym bag night before, set strict 10 PM phone alarm, schedule outreach time Monday morning..."
              value={fixes}
              onChange={(e) => setFixes(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          {/* Priorities */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <label className="text-lg font-semibold">Next Week Priorities</label>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              Top 3-5 priorities. What MUST get done?
            </p>
            <Textarea
              placeholder="Example: 1) Complete GenAI Module 5, 2) Ship BRDR campaign v2, 3) Hit 5/5 gym days, 4) Meal prep Sunday..."
              value={priorities}
              onChange={(e) => setPriorities(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          <Button onClick={saveReview} size="lg" className="w-full">
            Save Weekly Review
          </Button>
        </CardContent>
      </Card>

      {/* Review History */}
      <Card>
        <CardHeader>
          <CardTitle>Review History</CardTitle>
          <CardDescription>Your weekly reflections</CardDescription>
        </CardHeader>
        <CardContent>
          {appData.weeklyReviews.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No weekly reviews yet. Complete your first review above!
            </p>
          ) : (
            <div className="space-y-6">
              {appData.weeklyReviews
                .slice()
                .reverse()
                .map((review, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">
                        Week of {formatDate(review.weekStartDate)}
                      </h3>
                    </div>

                    {review.wins && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <h4 className="font-semibold text-green-700 dark:text-green-400">
                            Wins
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground pl-6">
                          {review.wins}
                        </p>
                      </div>
                    )}

                    {review.failures && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="h-4 w-4 text-red-600" />
                          <h4 className="font-semibold text-red-700 dark:text-red-400">
                            Challenges
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground pl-6">
                          {review.failures}
                        </p>
                      </div>
                    )}

                    {review.fixes && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="h-4 w-4 text-orange-600" />
                          <h4 className="font-semibold text-orange-700 dark:text-orange-400">
                            Fixes
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground pl-6">
                          {review.fixes}
                        </p>
                      </div>
                    )}

                    {review.priorities && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="h-4 w-4 text-blue-600" />
                          <h4 className="font-semibold text-blue-700 dark:text-blue-400">
                            Priorities
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground pl-6">
                          {review.priorities}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Review Guide */}
      <Card>
        <CardHeader>
          <CardTitle>How to Review Effectively</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">1. Be Honest</h3>
              <p className="text-muted-foreground text-sm">
                The review is for you. No one else sees this. Brutal honesty leads to real growth.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">2. Celebrate Wins</h3>
              <p className="text-muted-foreground text-sm">
                Acknowledge progress, no matter how small. Wins build momentum and confidence.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">3. Analyze Failures</h3>
              <p className="text-muted-foreground text-sm">
                Don't beat yourself up, but don't make excuses either. What actually went wrong?
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">4. Create Actionable Fixes</h3>
              <p className="text-muted-foreground text-sm">
                "Try harder" isn't a fix. "Set alarm 30 minutes earlier" is. Be specific.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2">5. Limit Priorities</h3>
              <p className="text-muted-foreground text-sm">
                3-5 priorities max. Everything can't be urgent. Focus wins.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
