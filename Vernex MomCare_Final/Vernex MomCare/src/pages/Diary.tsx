import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Calendar, Image, Smile, Edit } from 'lucide-react';

type Mood = 'happy' | 'calm' | 'tired' | 'sad';

interface DiaryEntry {
  date: string;
  text: string;
  mood?: Mood;
  image?: string;
}

export default function Diary() {
  const today = new Date().toISOString().slice(0, 10);

  const [selectedDate, setSelectedDate] = useState(today);
  const [entries, setEntries] = useState<Record<string, DiaryEntry>>({});
  const [text, setText] = useState('');
  const [mood, setMood] = useState<Mood | undefined>();
  const [image, setImage] = useState<string | undefined>();

  const existingEntry = entries[selectedDate];

  const handleSave = () => {
    setEntries({
      ...entries,
      [selectedDate]: {
        date: selectedDate,
        text,
        mood,
        image,
      },
    });
  };

  const handleImageUpload = (file: File) => {
    const previewUrl = URL.createObjectURL(file);
    setImage(previewUrl);
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">My Pregnancy Diary</h1>
          <p className="text-muted-foreground">
            A safe space to write, reflect, and remember 💗
          </p>
        </div>

        {/* Date Picker */}
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Calendar className="h-5 w-5 text-primary" />
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                const entry = entries[e.target.value];
                setText(entry?.text || '');
                setMood(entry?.mood);
                setImage(entry?.image);
              }}
              className="w-fit"
            />
          </CardContent>
        </Card>

        {/* Existing Entry View */}
        {existingEntry && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Edit className="h-5 w-5 text-primary" />
                Your Story for {selectedDate}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {existingEntry.mood && (
                <p className="text-sm">
                  Mood: <span className="capitalize">{existingEntry.mood}</span>
                </p>
              )}
              <p className="whitespace-pre-line text-muted-foreground">
                {existingEntry.text}
              </p>
              {existingEntry.image && (
                <img
                  src={existingEntry.image}
                  alt="Diary"
                  className="rounded-xl max-h-64"
                />
              )}
            </CardContent>
          </Card>
        )}

        {/* Write / Edit Section */}
        <Card>
          <CardHeader>
            <CardTitle>How was your day, mom? 🌸</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Mood */}
            <div className="flex gap-2">
              {(['happy', 'calm', 'tired', 'sad'] as Mood[]).map((m) => (
                <Button
                  key={m}
                  variant={mood === m ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setMood(m)}
                  className="capitalize"
                >
                  <Smile className="h-4 w-4 mr-1" />
                  {m}
                </Button>
              ))}
            </div>

            {/* Text */}
            <Textarea
              placeholder="Write anything you feel like today..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
            />

            {/* Image Upload */}
            <div>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-primary">
                <Image className="h-4 w-4" />
                Add an image
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) =>
                    e.target.files && handleImageUpload(e.target.files[0])
                  }
                />
              </label>
              {image && (
                <img
                  src={image}
                  alt="Preview"
                  className="mt-3 rounded-xl max-h-48"
                />
              )}
            </div>

            {/* Save */}
            <Button onClick={handleSave} className="w-full">
              Save Today’s Story 💖
            </Button>
          </CardContent>
        </Card>

        {/* Empty State */}
        {!existingEntry && !text && (
          <p className="text-center text-sm text-muted-foreground">
            You haven’t written anything for this day yet 🌷
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}
