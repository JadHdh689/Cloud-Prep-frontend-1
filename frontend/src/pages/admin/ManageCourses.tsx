import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Upload, FileText, Trash2, BookOpen } from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  services: string[];
  documents: Document[];
  chapters: number;
  sections: number;
  createdAt: string;
}

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
}

const mockCourses: Course[] = [
  {
    id: "aws-basics",
    title: "AWS Fundamentals",
    description: "Learn the core AWS services and concepts to get started with cloud computing.",
    difficulty: "Beginner",
    services: ["EC2", "S3", "IAM", "VPC"],
    documents: [
      { id: "1", name: "AWS Introduction.pdf", type: "PDF", size: "2.4 MB", uploadedAt: "2024-01-15" },
      { id: "2", name: "EC2 Guide.docx", type: "Word", size: "1.8 MB", uploadedAt: "2024-01-16" }
    ],
    chapters: 6,
    sections: 24,
    createdAt: "2024-01-15"
  },
  {
    id: "advanced-aws",
    title: "Advanced AWS Architecture",
    description: "Deep dive into advanced AWS services and architectural patterns.",
    difficulty: "Advanced",
    services: ["Lambda", "API Gateway", "DynamoDB", "CloudFormation"],
    documents: [
      { id: "3", name: "Serverless Architecture.pdf", type: "PDF", size: "3.2 MB", uploadedAt: "2024-02-01" }
    ],
    chapters: 8,
    sections: 45,
    createdAt: "2024-02-01"
  }
];

export default function ManageCourses() {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
    difficulty: "Beginner" as const,
    services: [] as string[]
  });

  const handleCreateCourse = () => {
    if (!newCourse.title || !newCourse.description) return;

    const course: Course = {
      id: newCourse.title.toLowerCase().replace(/\s+/g, '-'),
      title: newCourse.title,
      description: newCourse.description,
      difficulty: newCourse.difficulty,
      services: newCourse.services,
      documents: [],
      chapters: 0,
      sections: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setCourses([...courses, course]);
    setNewCourse({ title: "", description: "", difficulty: "Beginner", services: [] });
    setShowCreateCourse(false);
  };

  const handleDeleteCourse = (courseId: string) => {
    setCourses(courses.filter(c => c.id !== courseId));
  };

  const handleAddService = (service: string) => {
    if (service && !newCourse.services.includes(service)) {
      setNewCourse({
        ...newCourse,
        services: [...newCourse.services, service]
      });
    }
  };

  const handleRemoveService = (service: string) => {
    setNewCourse({
      ...newCourse,
      services: newCourse.services.filter(s => s !== service)
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800";
      case "Intermediate": return "bg-yellow-100 text-yellow-800";
      case "Advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Course Management</h1>
            <p className="text-muted-foreground">Create and manage AWS courses</p>
          </div>
          
          <Dialog open={showCreateCourse} onOpenChange={setShowCreateCourse}>
            <DialogTrigger asChild>
              <Button variant="aws">
                <Plus className="w-4 h-4 mr-2" />
                Create Course
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Course</DialogTitle>
                <DialogDescription>Add a new AWS course to the platform</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Course Title</Label>
                  <Input
                    id="title"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                    placeholder="e.g., AWS Security Best Practices"
                  />
                </div>
                
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                    placeholder="Describe what students will learn..."
                    rows={3}
                  />
                </div>
                
                <div>
                  <Label htmlFor="difficulty">Difficulty Level</Label>
                  <Select 
                    value={newCourse.difficulty} 
                    onValueChange={(value: any) => setNewCourse({...newCourse, difficulty: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label>AWS Services Covered</Label>
                  <div className="flex flex-wrap gap-2 mt-2 mb-2">
                    {newCourse.services.map((service) => (
                      <Badge key={service} variant="secondary" className="cursor-pointer"
                        onClick={() => handleRemoveService(service)}
                      >
                        {service} ×
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Add AWS service (e.g., EC2, S3)"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleAddService((e.target as HTMLInputElement).value);
                          (e.target as HTMLInputElement).value = '';
                        }
                      }}
                    />
                  </div>
                </div>
                
                <Button onClick={handleCreateCourse} className="w-full">
                  Create Course
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {courses.map((course) => (
            <Card key={course.id} className="hover:shadow-aws transition-all duration-200">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <Badge className={getDifficultyColor(course.difficulty)}>
                    {course.difficulty}
                  </Badge>
                </div>
                <CardDescription>{course.description}</CardDescription>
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
                    <BookOpen className="w-4 h-4" />
                    <span>{course.chapters} chapters</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FileText className="w-4 h-4" />
                    <span>{course.documents.length} docs</span>
                  </div>
                  <div className="text-xs">
                    Created: {new Date(course.createdAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        onClick={() => setSelectedCourse(course)}
                      >
                        Manage Content
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      {selectedCourse && (
                        <>
                          <DialogHeader>
                            <DialogTitle>Manage Course - {selectedCourse.title}</DialogTitle>
                          </DialogHeader>
                          <Tabs defaultValue="documents" className="w-full">
                            <TabsList className="grid w-full grid-cols-2">
                              <TabsTrigger value="documents">Documents</TabsTrigger>
                              <TabsTrigger value="structure">Course Structure</TabsTrigger>
                            </TabsList>
                            <TabsContent value="documents" className="space-y-4">
                              <div className="flex justify-between items-center">
                                <h4 className="font-medium">Course Documents</h4>
                                <Button variant="outline" size="sm">
                                  <Upload className="w-4 h-4 mr-2" />
                                  Upload Document
                                </Button>
                              </div>
                              
                              {selectedCourse.documents.length > 0 ? (
                                <div className="space-y-2">
                                  {selectedCourse.documents.map((doc) => (
                                    <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                                      <div className="flex items-center space-x-3">
                                        <FileText className="w-5 h-5 text-primary" />
                                        <div>
                                          <p className="font-medium">{doc.name}</p>
                                          <p className="text-sm text-muted-foreground">
                                            {doc.type} • {doc.size} • {new Date(doc.uploadedAt).toLocaleDateString()}
                                          </p>
                                        </div>
                                      </div>
                                      <Button variant="ghost" size="icon" className="text-destructive">
                                        <Trash2 className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                  <p>No documents uploaded yet</p>
                                  <p className="text-sm">Upload PDF, Word, or text files to generate course content</p>
                                </div>
                              )}
                            </TabsContent>
                            <TabsContent value="structure">
                              <div className="text-center py-8 text-muted-foreground">
                                <BookOpen className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>Course structure will be auto-generated</p>
                                <p className="text-sm">Upload documents first to create chapters and sections</p>
                              </div>
                            </TabsContent>
                          </Tabs>
                        </>
                      )}
                    </DialogContent>
                  </Dialog>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteCourse(course.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}