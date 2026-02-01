import { Baby, Calendar, Heart, Bell, Sparkles } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { mockPatients, getBabyDevelopment } from '@/data/mockData';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function PatientDashboard() {
  // Using first patient as demo patient data
  const patient = mockPatients[0];
  const gestationalWeek = patient.gestationalWeek;
  const gestationalDay = Math.floor(Math.random() * 7);
  const progressPercent = (gestationalWeek / 40) * 100;
  const dueDate = new Date(patient.pregnancyStartDate);
  dueDate.setDate(dueDate.getDate() + 280);

  const reminders = [
    { icon: '💊', text: 'Take prenatal vitamins', time: 'Daily' },
    { icon: '📅', text: 'Next ultrasound appointment', time: 'Dec 28' },
    { icon: '🏃‍♀️', text: '30 min walk completed', time: 'Today' },
    { icon: '💧', text: 'Stay hydrated - 8 glasses', time: 'Daily goal' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">
          Hello, {patient.name.split(' ')[0]}! 👋
        </h1>
        <p className="text-muted-foreground">
          Here's your pregnancy journey at a glance
        </p>
      </div>

      {/* Pregnancy Progress Card */}
      <Card className="overflow-hidden border-none bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 animate-fade-in">
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20">
                  <Baby className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Progress</p>
                  <p className="text-3xl font-bold text-foreground">
                    Week {gestationalWeek}, Day {gestationalDay}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pregnancy Progress</span>
                  <span className="font-medium text-primary">{Math.round(progressPercent)}%</span>
                </div>
                <Progress value={progressPercent} className="h-3 rounded-full" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Conception</span>
                  <span>Due: {dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </div>

            {/* Baby Size */}
            <div className="flex items-center justify-center md:w-48">
              <div className="text-center p-6 rounded-2xl bg-background/60">
                <p className="text-4xl mb-2">🌽</p>
                <p className="text-sm font-medium text-foreground">Size of an ear of corn</p>
                <p className="text-xs text-muted-foreground">~30 cm long</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Days Until Due"
          value={Math.round((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))}
          subtitle="Stay positive!"
          icon={<Calendar className="h-6 w-6" />}
          variant="primary"
        />
        <StatCard
          title="Week Milestone"
          value="Third Trimester"
          subtitle={`Week ${gestationalWeek} of 40`}
          icon={<Heart className="h-6 w-6" />}
          variant="default"
        />
        <StatCard
          title="Health Score"
          value="Excellent"
          subtitle="Based on your logs"
          icon={<Sparkles className="h-6 w-6" />}
          variant="primary"
        />
      </div>

      {/* Baby Development & Reminders */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Baby Development */}
        <Card className="animate-fade-in" style={{ animationDelay: '100ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Baby className="h-5 w-5 text-primary" />
              Baby Development
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              {getBabyDevelopment(gestationalWeek)}
            </p>
            <div className="rounded-xl bg-accent/50 p-4">
              <p className="text-sm font-medium text-foreground mb-2">This Week's Highlights:</p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Baby can hear your voice and music</li>
                <li>• Developing regular sleep patterns</li>
                <li>• Skin becoming less translucent</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Reminders */}
        <Card className="animate-fade-in" style={{ animationDelay: '200ms' }}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Bell className="h-5 w-5 text-primary" />
              Health Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {reminders.map((reminder, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl border bg-background p-3 transition-colors hover:bg-accent/30"
                >
                  <span className="text-2xl">{reminder.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{reminder.text}</p>
                    <p className="text-xs text-muted-foreground">{reminder.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reassuring Message */}
      <div className="rounded-2xl bg-gradient-to-r from-primary/10 to-accent/20 p-6 text-center animate-fade-in" style={{ animationDelay: '300ms' }}>
        <p className="text-lg font-medium text-foreground mb-1">
          You're doing great, mom! 💕
        </p>
        <p className="text-sm text-muted-foreground">
          Every step of this journey matters. Your baby is growing healthy and strong.
        </p>
      </div>
    </div>
  );
}
