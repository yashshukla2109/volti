import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Heart, Share2 } from "lucide-react";

const Community = () => {
  const [newPost, setNewPost] = useState("");

  const posts = [
    {
      id: 1,
      author: "SolarSam",
      avatar: "SS",
      content: "Just hit 50kWh production this month! The new panels are working great. Anyone else seeing improved efficiency?",
      likes: 24,
      comments: 8,
      time: "2 hours ago"
    },
    {
      id: 2,
      author: "EcoWarrior",
      avatar: "EW",
      content: "Market prices are looking good today. Perfect time to list excess energy!",
      likes: 15,
      comments: 3,
      time: "5 hours ago"
    },
    {
      id: 3,
      author: "GreenTechPro",
      avatar: "GT",
      content: "Question: What's the best time to trade energy? I'm new to the platform and looking for tips.",
      likes: 31,
      comments: 12,
      time: "1 day ago"
    }
  ];

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Community</h1>
            <p className="text-muted-foreground">Connect with other energy traders</p>
          </header>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow mb-6 animate-slide-up">
            <h3 className="text-lg font-bold mb-4">Share with the community</h3>
            <Textarea
              placeholder="What's on your mind?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="mb-4 min-h-24"
            />
            <Button className="w-full">Post</Button>
          </Card>

          <div className="space-y-4">
            {posts.map((post, idx) => (
              <Card 
                key={post.id}
                className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow animate-slide-up hover:scale-[1.01] transition-transform duration-300"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary">
                    <AvatarFallback className="bg-gradient-aurora text-white font-bold">
                      {post.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold">{post.author}</h4>
                      <span className="text-sm text-muted-foreground">{post.time}</span>
                    </div>
                    <p className="text-foreground mb-4">{post.content}</p>
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors">
                        <Heart className="h-5 w-5" />
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                        <MessageCircle className="h-5 w-5" />
                        <span>{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors">
                        <Share2 className="h-5 w-5" />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Community;
