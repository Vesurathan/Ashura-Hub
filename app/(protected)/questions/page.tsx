'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LoadingSpinner } from '@/components/ui/loading';

interface Answer {
  id: string;
  answerText: string;
  isAccepted: boolean;
  upvotes: number;
  developer: {
    id: string;
    name: string;
    email: string;
  };
  createdAt: string;
}

interface Question {
  id: string;
  title: string;
  description: string;
  status: string;
  views: number;
  customer: {
    id: string;
    name: string;
    email: string;
  };
  project: {
    id: string;
    title: string;
  } | null;
  answers?: Answer[];
  answersCount?: number;
  createdAt: string;
}

export default function QuestionsPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await fetch('/api/questions', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      const data = await response.json();
      // Ensure answers array is initialized even if not provided
      const questionsData = (data.data || []).map((q: any) => ({
        ...q,
        answers: q.answers || [],
        answersCount: q.answersCount || 0,
      }));
      setQuestions(questionsData);
    } catch (err) {
      console.error('Error fetching questions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async (questionId: string) => {
    if (!answerText.trim()) {
      setError('Please enter an answer');
      return;
    }

    setError('');
    setSubmitting(true);

    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const response = await fetch('/api/answers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          question_id: questionId,
          answer_text: answerText,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to post answer');
      }

      setAnswerText('');
      setSelectedQuestion(null);
      fetchQuestions();
    } catch (err: any) {
      setError(err.message || 'Failed to post answer');
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPEN':
        return 'default';
      case 'ANSWERED':
        return 'secondary';
      case 'RESOLVED':
        return 'default';
      case 'CLOSED':
        return 'outline';
      default:
        return 'outline';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Customer Questions</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Help customers by answering their questions about projects
        </p>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {questions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">No questions available at the moment.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {questions.map((question) => (
              <Card key={question.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="mb-2">{question.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mb-4 whitespace-pre-wrap">
                        {question.description}
                      </p>
                    </div>
                    <Badge variant={getStatusColor(question.status)}>
                      {question.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <div className="flex gap-4">
                      <span>By {question.customer.name}</span>
                      {question.project && (
                        <span>• Project: {question.project.title}</span>
                      )}
                      <span>• {question.answersCount ?? question.answers?.length ?? 0} answers</span>
                      <span>• {question.views} views</span>
                    </div>
                    <span>{formatDate(question.createdAt)}</span>
                  </div>

                  {question.answers && question.answers.length > 0 && (
                    <div className="border-t pt-4 space-y-3">
                      <h4 className="font-semibold">Answers:</h4>
                      {question.answers.map((answer) => (
                        <div key={answer.id} className="bg-muted p-4 rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold text-sm">{answer.developer.name}</p>
                              <p className="text-xs text-muted-foreground">{formatDate(answer.createdAt)}</p>
                            </div>
                            {answer.isAccepted && (
                              <Badge variant="default">Accepted</Badge>
                            )}
                          </div>
                          <p className="text-sm whitespace-pre-wrap">{answer.answerText}</p>
                          <div className="mt-2 text-xs text-muted-foreground">
                            ↑ {answer.upvotes} upvotes
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedQuestion?.id === question.id ? (
                    <div className="border-t pt-4 space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor={`answer-${question.id}`}>Your Answer</Label>
                        <Textarea
                          id={`answer-${question.id}`}
                          value={answerText}
                          onChange={(e) => setAnswerText(e.target.value)}
                          placeholder="Write your answer here..."
                          rows={4}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleSubmitAnswer(question.id)}
                          disabled={submitting}
                        >
                          {submitting ? (
                            <>
                              <LoadingSpinner className="mr-2 h-4 w-4" />
                              Posting...
                            </>
                          ) : (
                            'Post Answer'
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSelectedQuestion(null);
                            setAnswerText('');
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedQuestion(question);
                        setAnswerText('');
                      }}
                      className="w-full"
                    >
                      Answer This Question
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
