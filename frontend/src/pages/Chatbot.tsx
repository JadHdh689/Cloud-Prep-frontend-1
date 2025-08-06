import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Bot, User, Plus, MessageCircle } from "lucide-react";
import { Layout } from "@/components/Layout";

interface Message {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: Date;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
  lastActive: Date;
}

export default function Chatbot() {
  const [chats, setChats] = useState<Chat[]>([
    {
      id: "1",
      title: "AWS Learning Chat",
      messages: [
        {
          id: "1",
          content: "Hi! I'm your AWS learning assistant. I can help you with AWS concepts, generate practice exams, and answer questions about your courses. How can I help you today?",
          isBot: true,
          timestamp: new Date()
        }
      ],
      lastActive: new Date()
    }
  ]);
  const [currentChatId, setCurrentChatId] = useState("1");
  const [inputMessage, setInputMessage] = useState("");

  const currentChat = chats.find(chat => chat.id === currentChatId);
  const messages = currentChat?.messages || [];

  const createNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: `New Chat ${chats.length + 1}`,
      messages: [
        {
          id: Date.now().toString(),
          content: "Hi! I'm your AWS learning assistant. I can help you with AWS concepts, generate practice exams, and answer questions about your courses. How can I help you today?",
          isBot: true,
          timestamp: new Date()
        }
      ],
      lastActive: new Date()
    };
    setChats(prev => [...prev, newChat]);
    setCurrentChatId(newChat.id);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !currentChat) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    const updatedMessages = [...currentChat.messages, userMessage];
    
    setChats(prev => prev.map(chat => 
      chat.id === currentChatId 
        ? { ...chat, messages: updatedMessages, lastActive: new Date() }
        : chat
    ));

    // Simulate bot response (just "hi" for now as requested)
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Hi",
        isBot: true,
        timestamp: new Date()
      };
      
      setChats(prev => prev.map(chat => 
        chat.id === currentChatId 
          ? { ...chat, messages: [...updatedMessages, botMessage], lastActive: new Date() }
          : chat
      ));
    }, 1000);

    setInputMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 h-[calc(100vh-4rem)] flex gap-4">
        {/* Chat Sidebar */}
        <div className="w-64 flex flex-col">
          <Button onClick={createNewChat} className="mb-4 w-full" variant="aws">
            <Plus className="w-4 h-4 mr-2" />
            New Chat
          </Button>
          
          <Card className="flex-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Chat History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[calc(100vh-12rem)]">
                <div className="space-y-1 p-2">
                  {chats.map((chat) => (
                    <Button
                      key={chat.id}
                      variant={chat.id === currentChatId ? "aws" : "ghost"}
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => setCurrentChatId(chat.id)}
                    >
                      <MessageCircle className="w-4 h-4 mr-2 shrink-0" />
                      <div className="truncate">
                        <div className="font-medium truncate">{chat.title}</div>
                        <div className="text-xs opacity-70">
                          {chat.lastActive.toLocaleDateString()}
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Main Chat Area */}
        <Card className="flex-1 flex flex-col shadow-elegant">
          <CardHeader className="bg-gradient-aws text-white">
            <CardTitle className="flex items-center space-x-2">
              <Bot className="w-6 h-6" />
              <span>{currentChat?.title}</span>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.isBot ? "" : "flex-row-reverse space-x-reverse"
                    } animate-fade-in`}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarFallback 
                        className={message.isBot ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}
                      >
                        {message.isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.isBot
                          ? "bg-muted text-muted-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="border-t border-border p-4">
              <div className="flex space-x-2">
                <Input
                  placeholder="Type your message here..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1"
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  variant="aws"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setInputMessage("Generate an exam for EC2")}
                >
                  Generate EC2 Exam
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setInputMessage("Explain VPC networking")}
                >
                  Explain VPC
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setInputMessage("What is Lambda?")}
                >
                  What is Lambda?
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}