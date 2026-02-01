import { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockMessages, mockPatients } from '@/data/mockData';
import { Message } from '@/types';
import {
  Send,
  Bot,
  User,
  Stethoscope,
  Info,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Chat() {
  const { user } = useAuth();
  const isDoctor = user?.role === 'doctor';
  const [activeTab, setActiveTab] = useState<'ai' | 'doctor'>('ai');
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      content: inputValue,
      senderId: user?.id || 'user',
      senderType: isDoctor ? 'doctor' : 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    if (activeTab === 'ai') {
      setIsTyping(true);
      // Simulate AI response
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const aiResponse: Message = {
        id: `msg-${Date.now()}-ai`,
        content: getAIResponse(inputValue),
        senderId: 'ai',
        senderType: 'ai',
        timestamp: new Date(),
        isAI: true,
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }
  };

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('pain') || lowerMessage.includes('hurt')) {
      return "I understand you're experiencing discomfort. Mild aches can be normal during pregnancy, but please monitor the intensity. If the pain is severe, persistent, or accompanied by bleeding, please contact your doctor immediately. In the meantime, try resting, staying hydrated, and using a warm compress for muscle aches.";
    }
    if (lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('diet')) {
      return "A balanced diet is essential during pregnancy. Focus on foods rich in folate (leafy greens, beans), iron (lean meats, spinach), calcium (dairy, fortified foods), and omega-3 fatty acids (salmon, walnuts). Avoid raw fish, unpasteurized dairy, and limit caffeine. Stay hydrated with at least 8-10 glasses of water daily.";
    }
    if (lowerMessage.includes('exercise') || lowerMessage.includes('workout')) {
      return "Gentle exercise is beneficial during pregnancy! Walking, swimming, and prenatal yoga are excellent choices. Aim for about 30 minutes of moderate activity most days. Avoid contact sports, activities with fall risk, and exercises lying flat on your back after the first trimester. Always listen to your body and stop if you feel dizzy or uncomfortable.";
    }
    if (lowerMessage.includes('sleep')) {
      return "Sleep is crucial during pregnancy. Try sleeping on your left side to improve blood flow to your baby. Use pillows to support your belly and between your knees. Avoid heavy meals and screen time before bed. If you have trouble sleeping, gentle relaxation techniques or warm milk might help.";
    }

    return "Thank you for your question. I'm here to provide general pregnancy information and support. Remember, while I can offer guidance, it's always best to consult with your healthcare provider for personalized medical advice. Is there anything specific about your pregnancy journey I can help you with?";
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-foreground">Chat</h1>
          <p className="text-muted-foreground">
            {isDoctor
              ? 'Communicate with your patients'
              : 'Get support from AI or your doctor'}
          </p>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden">
          {/* Chat Mode Tabs */}
          <CardHeader className="pb-0 border-b">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'ai' | 'doctor')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="ai" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  AI Assistant
                </TabsTrigger>
                <TabsTrigger value="doctor" className="gap-2">
                  <Stethoscope className="h-4 w-4" />
                  {isDoctor ? 'Patient Chat' : 'Doctor Chat'}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>

          {/* Disclaimer for AI */}
          {activeTab === 'ai' && (
            <div className="flex items-center gap-2 bg-info/10 border-b border-info/20 px-4 py-2">
              <Info className="h-4 w-4 text-info shrink-0" />
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Pregnancy Support Assistant</span> – 
                This assistant does not replace professional medical advice.
              </p>
            </div>
          )}

          {/* Messages */}
          <CardContent className="flex-1 p-0 overflow-hidden">
            <ScrollArea className="h-full p-4">
              <div className="space-y-4">
                {/* Welcome Message */}
                {activeTab === 'ai' && messages.length <= 4 && (
                  <div className="text-center py-8 animate-fade-in">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 mx-auto mb-4">
                      <Bot className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">Pregnancy Support Assistant</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto">
                      I'm here to help answer your pregnancy-related questions. 
                      Ask me about nutrition, symptoms, exercise, or any other concerns.
                    </p>
                  </div>
                )}

                {/* Message List */}
                {messages
                  .filter((m) => (activeTab === 'ai' ? m.isAI || m.senderType === 'user' : !m.isAI))
                  .map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        'flex gap-3 animate-fade-in',
                        message.senderType !== 'ai' && !isDoctor && message.senderType === 'user'
                          ? 'flex-row-reverse'
                          : '',
                        isDoctor && message.senderType === 'doctor' ? 'flex-row-reverse' : ''
                      )}
                    >
                      {/* Avatar */}
                      <div
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                          message.isAI
                            ? 'bg-primary/10'
                            : message.senderType === 'doctor'
                            ? 'bg-info/10'
                            : 'bg-accent'
                        )}
                      >
                        {message.isAI ? (
                          <Bot className="h-4 w-4 text-primary" />
                        ) : message.senderType === 'doctor' ? (
                          <Stethoscope className="h-4 w-4 text-info" />
                        ) : (
                          <User className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>

                      {/* Message Bubble */}
                      <div
                        className={cn(
                          'rounded-2xl px-4 py-3 max-w-[75%]',
                          message.isAI
                            ? 'bg-primary/10 rounded-tl-sm'
                            : message.senderType === 'doctor'
                            ? isDoctor
                              ? 'bg-primary text-primary-foreground rounded-tr-sm'
                              : 'bg-info/10 rounded-tl-sm'
                            : !isDoctor && message.senderType === 'user'
                            ? 'bg-primary text-primary-foreground rounded-tr-sm'
                            : 'bg-accent rounded-tl-sm'
                        )}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p
                          className={cn(
                            'text-[10px] mt-1',
                            message.senderType === 'user' && !isDoctor
                              ? 'text-primary-foreground/70'
                              : isDoctor && message.senderType === 'doctor'
                              ? 'text-primary-foreground/70'
                              : 'text-muted-foreground'
                          )}
                        >
                          {message.timestamp.toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex gap-3 animate-fade-in">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="rounded-2xl bg-primary/10 px-4 py-3 rounded-tl-sm">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-primary/50 animate-pulse-soft" />
                        <span className="h-2 w-2 rounded-full bg-primary/50 animate-pulse-soft" style={{ animationDelay: '150ms' }} />
                        <span className="h-2 w-2 rounded-full bg-primary/50 animate-pulse-soft" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </CardContent>

          {/* Input */}
          <div className="border-t p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex gap-2"
            >
              <Input
                placeholder={
                  activeTab === 'ai'
                    ? 'Ask a pregnancy-related question...'
                    : isDoctor
                    ? 'Message your patient...'
                    : 'Message your doctor...'
                }
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="rounded-xl"
              />
              <Button type="submit" size="icon" className="rounded-xl shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
