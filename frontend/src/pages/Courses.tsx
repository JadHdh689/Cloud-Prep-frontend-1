import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, Clock, Users, Award, ChevronRight, Search } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface Course {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  services: string[];
  chapters: number;
  sections: number;
  enrolled: number;
  progress?: number;
}

const mockCourses: Course[] = [
  {
    id: "aws-basics",
    title: "AWS Fundamentals",
    description: "Learn the core AWS services and concepts to get started with cloud computing.",
    difficulty: "Beginner",
    duration: "8 hours",
    services: ["EC2", "S3", "IAM", "VPC"],
    chapters: 6,
    sections: 24,
    enrolled: 1250,
    progress: 75
  },
  {
    id: "advanced-aws",
    title: "Advanced AWS Architecture",
    description: "Deep dive into advanced AWS services and architectural patterns for scalable applications.",
    difficulty: "Advanced",
    duration: "16 hours",
    services: ["Lambda", "API Gateway", "DynamoDB", "CloudFormation", "ECS"],
    chapters: 8,
    sections: 45,
    enrolled: 450,
    progress: 30
  },
  {
    id: "aws-security",
    title: "AWS Security & Compliance",
    description: "Master AWS security best practices and compliance frameworks.",
    difficulty: "Intermediate",
    duration: "12 hours",
    services: ["IAM", "CloudTrail", "Config", "GuardDuty", "WAF"],
    chapters: 7,
    sections: 35,
    enrolled: 800
  },
  {
    id: "serverless-aws",
    title: "Serverless Applications on AWS",
    description: "Build and deploy serverless applications using AWS services.",
    difficulty: "Intermediate",
    duration: "10 hours",
    services: ["Lambda", "API Gateway", "DynamoDB", "S3", "SQS"],
    chapters: 5,
    sections: 28,
    enrolled: 650
  }
];

export default function Courses() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [historyFilter, setHistoryFilter] = useState("all");

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Intermediate": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Advanced": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const filteredCourses = mockCourses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDifficulty = difficultyFilter === "all" || course.difficulty === difficultyFilter;
    
    const isEnrolled = user?.courses.includes(course.id);
    const matchesHistory = historyFilter === "all" || 
                          (historyFilter === "enrolled" && isEnrolled) ||
                          (historyFilter === "available" && !isEnrolled);
    
    return matchesSearch && matchesDifficulty && matchesHistory;
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">AWS Courses</h1>
          <p className="text-muted-foreground">
            Master Amazon Web Services with our comprehensive course library
          </p>
          
          {/* Search and Filter Controls */}
          <div className="flex flex-col md:flex-row gap-4 mt-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search courses, services, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={historyFilter} onValueChange={setHistoryFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                <SelectItem value="enrolled">Enrolled</SelectItem>
                <SelectItem value="available">Available</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filteredCourses.map((course) => {
            const isEnrolled = user?.courses.includes(course.id);
            const userProgress = user?.progress[course.id] || 0;

            return (
              <Card key={course.id} className="hover:shadow-aws transition-all duration-200 hover:scale-[1.02]">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{course.title}</CardTitle>
                    <Badge className={getDifficultyColor(course.difficulty)}>
                      {course.difficulty}
                    </Badge>
                  </div>
                  <CardDescription className="mt-2">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-1">
                    {course.services.map((service) => (
                      <Badge key={service} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.chapters} chapters</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{course.enrolled} enrolled</span>
                    </div>
                  </div>
                  
                  {isEnrolled && userProgress > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{userProgress}%</span>
                      </div>
                      <Progress value={userProgress} className="h-2" />
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center pt-2">
                    {isEnrolled ? (
                      <Button 
                        variant="aws" 
                        className="flex-1"
                        onClick={() => navigate(`/courses/${course.id}`)}
                      >
                        Continue Learning
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    ) : (
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => navigate(`/courses/${course.id}`)}
                      >
                        View Course
                      </Button>
                    )}
                    
                    {userProgress === 100 && (
                      <Award className="w-5 h-5 text-primary ml-2" />
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}