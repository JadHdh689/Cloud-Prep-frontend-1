import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserPlus, Eye, Trash2, MessageSquare } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  courses: string[];
  progress: Record<string, number>;
  joinDate: string;
  lastActive: string;
  chatCount: number;
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "admin@aws.com",
    isAdmin: true,
    courses: ["aws-basics", "advanced-aws"],
    progress: { "aws-basics": 75, "advanced-aws": 30 },
    joinDate: "2024-01-15",
    lastActive: "2024-08-05",
    chatCount: 45
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "student@aws.com",
    isAdmin: false,
    courses: ["aws-basics"],
    progress: { "aws-basics": 45 },
    joinDate: "2024-02-20",
    lastActive: "2024-08-04",
    chatCount: 23
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    isAdmin: false,
    courses: ["aws-basics", "aws-security"],
    progress: { "aws-basics": 100, "aws-security": 60 },
    joinDate: "2024-01-10",
    lastActive: "2024-08-03",
    chatCount: 67
  }
];

const courseNames: Record<string, string> = {
  "aws-basics": "AWS Fundamentals",
  "advanced-aws": "Advanced AWS Architecture",
  "aws-security": "AWS Security & Compliance",
  "serverless-aws": "Serverless Applications"
};

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    isAdmin: false
  });

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email) return;

    const user: User = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      isAdmin: newUser.isAdmin,
      courses: [],
      progress: {},
      joinDate: new Date().toISOString().split('T')[0],
      lastActive: new Date().toISOString().split('T')[0],
      chatCount: 0
    };

    setUsers([...users, user]);
    setNewUser({ name: "", email: "", isAdmin: false });
    setShowAddUser(false);
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  const getOverallProgress = (user: User) => {
    if (user.courses.length === 0) return 0;
    const totalProgress = user.courses.reduce((sum, courseId) => sum + (user.progress[courseId] || 0), 0);
    return Math.round(totalProgress / user.courses.length);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">User Management</h1>
            <p className="text-muted-foreground">Manage users, track progress, and view analytics</p>
          </div>
          
          <Dialog open={showAddUser} onOpenChange={setShowAddUser}>
            <DialogTrigger asChild>
              <Button variant="aws">
                <UserPlus className="w-4 h-4 mr-2" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>Create a new user account</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    placeholder="Enter email address"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="admin"
                    checked={newUser.isAdmin}
                    onCheckedChange={(checked) => setNewUser({...newUser, isAdmin: checked})}
                  />
                  <Label htmlFor="admin">Administrator</Label>
                </div>
                <Button onClick={handleAddUser} className="w-full">
                  Create User
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Users</CardTitle>
            <CardDescription>
              {users.length} total users • {users.filter(u => u.isAdmin).length} administrators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Courses</TableHead>
                  <TableHead>Overall Progress</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.isAdmin ? "default" : "secondary"}>
                        {user.isAdmin ? "Admin" : "Student"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{user.courses.length} enrolled</span>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{getOverallProgress(user)}%</span>
                        </div>
                        <Progress value={getOverallProgress(user)} className="h-2 w-20" />
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(user.lastActive).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedUser(user)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            {selectedUser && (
                              <>
                                <DialogHeader>
                                  <DialogTitle>User Details - {selectedUser.name}</DialogTitle>
                                </DialogHeader>
                                <Tabs defaultValue="courses" className="w-full">
                                  <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="courses">Courses & Progress</TabsTrigger>
                                    <TabsTrigger value="activity">Chat History</TabsTrigger>
                                  </TabsList>
                                  <TabsContent value="courses" className="space-y-4">
                                    {selectedUser.courses.length > 0 ? (
                                      selectedUser.courses.map((courseId) => (
                                        <Card key={courseId}>
                                          <CardContent className="pt-4">
                                            <div className="flex justify-between items-center mb-2">
                                              <h4 className="font-medium">{courseNames[courseId]}</h4>
                                              <span className="text-sm text-muted-foreground">
                                                {selectedUser.progress[courseId] || 0}%
                                              </span>
                                            </div>
                                            <Progress value={selectedUser.progress[courseId] || 0} />
                                          </CardContent>
                                        </Card>
                                      ))
                                    ) : (
                                      <p className="text-muted-foreground text-center py-8">No courses enrolled</p>
                                    )}
                                  </TabsContent>
                                  <TabsContent value="activity">
                                    <Card>
                                      <CardContent className="pt-4">
                                        <div className="flex items-center space-x-2 mb-4">
                                          <MessageSquare className="w-5 h-5 text-primary" />
                                          <span className="font-medium">Chat Sessions: {selectedUser.chatCount}</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                          Detailed chat history would be displayed here in a real implementation.
                                        </p>
                                      </CardContent>
                                    </Card>
                                  </TabsContent>
                                </Tabs>
                              </>
                            )}
                          </DialogContent>
                        </Dialog>
                        
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}