import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { BookOpen, Clock, Users, ArrowLeft, CheckCircle, XCircle, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock course data
const courseData = {
  "aws-basics": {
    id: "aws-basics",
    title: "AWS Fundamentals",
    description: "Learn the core AWS services and concepts to get started with cloud computing.",
    difficulty: "Beginner",
    duration: "8 hours",
    services: ["EC2", "S3", "IAM", "VPC"],
    chapters: [
      {
        id: "chapter-1",
        title: "Introduction to AWS",
        sections: [
          {
            id: "section-1",
            title: "What is Cloud Computing?",
            content: [
              {
                type: "paragraph",
                text: "Cloud computing is the on-demand delivery of IT resources over the Internet with pay-as-you-go pricing. Instead of buying, owning, and maintaining physical data centers and servers, you can access technology services, such as computing power, storage, and databases, on an as-needed basis from a cloud provider like Amazon Web Services (AWS)."
              },
              {
                type: "image",
                src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
                alt: "Cloud computing visualization"
              },
              {
                type: "paragraph",
                text: "The main benefits of cloud computing include cost savings, scalability, reliability, and security. With cloud computing, you can innovate faster, achieve flexible resources, and benefit from massive economies of scale."
              }
            ],
            quiz: {
              questions: [
                {
                  id: "q1",
                  question: "What is the primary benefit of cloud computing's pay-as-you-go pricing model?",
                  options: [
                    "You only pay for the resources you actually use",
                    "You get unlimited resources for a fixed price",
                    "You pay upfront for all resources"
                  ],
                  correct: 0
                },
                {
                  id: "q2",
                  question: "Which of the following is NOT a main benefit of cloud computing?",
                  options: [
                    "Cost savings",
                    "Physical server ownership",
                    "Scalability"
                  ],
                  correct: 1
                },
                {
                  id: "q3",
                  question: "What does AWS stand for?",
                  options: [
                    "Amazon Web Services",
                    "Amazon Website Solutions",
                    "Automated Web Systems"
                  ],
                  correct: 0
                }
              ]
            }
          }
        ]
      }
    ]
  }
};

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResults, setQuizResults] = useState<Record<string, boolean>>({});
  const [showResults, setShowResults] = useState<Record<string, boolean>>({});

  const course = courseId ? courseData[courseId as keyof typeof courseData] : null;

  if (!course) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto p-6">
          <Card>
            <CardContent className="text-center py-12">
              <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
              <p className="text-muted-foreground mb-6">The course you're looking for doesn't exist.</p>
              <Button onClick={() => navigate("/courses")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Courses
              </Button>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  const selectedChapterData = selectedChapter 
    ? course.chapters.find(c => c.id === selectedChapter) 
    : null;

  const selectedSectionData = selectedSection && selectedChapterData
    ? selectedChapterData.sections.find(s => s.id === selectedSection)
    : null;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Intermediate": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Advanced": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const handleQuizSubmit = (questionId: string, sectionId: string) => {
    const section = selectedSectionData;
    if (!section) return;

    const question = section.quiz.questions.find(q => q.id === questionId);
    if (!question) return;

    const userAnswer = quizAnswers[questionId];
    const isCorrect = userAnswer === question.correct;
    
    setQuizResults(prev => ({ ...prev, [questionId]: isCorrect }));
    setShowResults(prev => ({ ...prev, [questionId]: true }));

    toast({
      title: isCorrect ? "Correct!" : "Incorrect",
      description: isCorrect 
        ? "Well done! You got the right answer." 
        : `The correct answer is: ${question.options[question.correct]}`,
      variant: isCorrect ? "default" : "destructive"
    });
  };

  const handleRetryQuestion = (questionId: string) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: undefined }));
    setQuizResults(prev => ({ ...prev, [questionId]: undefined }));
    setShowResults(prev => ({ ...prev, [questionId]: false }));
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate("/courses")} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Button>

          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-2xl mb-2">{course.title}</CardTitle>
                  <CardDescription className="text-base">{course.description}</CardDescription>
                </div>
                <Badge className={getDifficultyColor(course.difficulty)}>
                  {course.difficulty}
                </Badge>
              </div>
              
              <div className="flex flex-wrap gap-1 mt-4">
                {course.services.map((service) => (
                  <Badge key={service} variant="outline" className="text-xs">
                    {service}
                  </Badge>
                ))}
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground mt-4">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.chapters.length} chapters</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>Demo Course</span>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Course Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Course Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {course.chapters.map((chapter) => (
                  <div key={chapter.id}>
                    <Button
                      variant={selectedChapter === chapter.id ? "aws" : "ghost"}
                      className="w-full justify-start mb-2"
                      onClick={() => {
                        setSelectedChapter(chapter.id);
                        setSelectedSection(null);
                      }}
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      {chapter.title}
                    </Button>
                    
                    {selectedChapter === chapter.id && (
                      <div className="ml-6 space-y-1">
                        {chapter.sections.map((section) => (
                          <Button
                            key={section.id}
                            variant={selectedSection === section.id ? "secondary" : "ghost"}
                            size="sm"
                            className="w-full justify-start text-xs"
                            onClick={() => setSelectedSection(section.id)}
                          >
                            {section.title}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {!selectedChapter && (
              <Card>
                <CardContent className="text-center py-12">
                  <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Select a Chapter</h3>
                  <p className="text-muted-foreground">Choose a chapter from the sidebar to start learning.</p>
                </CardContent>
              </Card>
            )}

            {selectedChapter && !selectedSection && (
              <Card>
                <CardContent className="text-center py-12">
                  <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Select a Section</h3>
                  <p className="text-muted-foreground">Choose a section to view the content and quiz.</p>
                </CardContent>
              </Card>
            )}

            {selectedSectionData && (
              <div className="space-y-6">
                {/* Section Content */}
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedSectionData.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {selectedSectionData.content.map((item, index) => {
                      if (item.type === "paragraph") {
                        return (
                          <p key={index} className="text-foreground leading-relaxed">
                            {item.text}
                          </p>
                        );
                      }
                      if (item.type === "image") {
                        return (
                          <div key={index} className="rounded-lg overflow-hidden">
                            <img
                              src={item.src}
                              alt={item.alt}
                              className="w-full h-64 object-cover"
                            />
                          </div>
                        );
                      }
                      return null;
                    })}
                  </CardContent>
                </Card>

                {/* Quiz Section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Section Quiz
                    </CardTitle>
                    <CardDescription>
                      Test your understanding with these questions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {selectedSectionData.quiz.questions.map((question, index) => (
                      <div key={question.id} className="border rounded-lg p-4">
                        <h4 className="font-medium mb-4">
                          Question {index + 1}: {question.question}
                        </h4>
                        
                        <RadioGroup
                          value={quizAnswers[question.id]?.toString() || ""}
                          onValueChange={(value) => {
                            if (!showResults[question.id]) {
                              setQuizAnswers(prev => ({ 
                                ...prev, 
                                [question.id]: parseInt(value) 
                              }));
                            }
                          }}
                          disabled={showResults[question.id]}
                        >
                          {question.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center space-x-2">
                              <RadioGroupItem 
                                value={optionIndex.toString()} 
                                id={`${question.id}-${optionIndex}`}
                                disabled={showResults[question.id]}
                              />
                              <Label 
                                htmlFor={`${question.id}-${optionIndex}`}
                                className={`flex-1 ${
                                  showResults[question.id]
                                    ? optionIndex === question.correct
                                      ? "text-green-600 font-medium"
                                      : quizAnswers[question.id] === optionIndex
                                        ? "text-red-600"
                                        : ""
                                    : ""
                                }`}
                              >
                                {option}
                                {showResults[question.id] && optionIndex === question.correct && (
                                  <CheckCircle className="w-4 h-4 ml-2 inline text-green-600" />
                                )}
                                {showResults[question.id] && 
                                 quizAnswers[question.id] === optionIndex && 
                                 optionIndex !== question.correct && (
                                  <XCircle className="w-4 h-4 ml-2 inline text-red-600" />
                                )}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                        
                        <div className="flex gap-2 mt-4">
                          {!showResults[question.id] ? (
                            <Button
                              onClick={() => handleQuizSubmit(question.id, selectedSectionData.id)}
                              disabled={quizAnswers[question.id] === undefined}
                              size="sm"
                            >
                              Submit Answer
                            </Button>
                          ) : (
                            <Button
                              onClick={() => handleRetryQuestion(question.id)}
                              variant="outline"
                              size="sm"
                            >
                              <RotateCcw className="w-4 h-4 mr-2" />
                              Retry
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}