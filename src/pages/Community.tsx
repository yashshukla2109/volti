import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Heart, Share2 } from "lucide-react";

const Community = () => {
  const [newPost, setNewPost] = useState("");
  const [commentText, setCommentText] = useState<{ [key: number]: string }>({});
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "SolarSam",
      avatar: "SS",
      content:
        "Just hit 50kWh production this month! The new panels are working great. Anyone else seeing improved efficiency?",
      likes: 24,
      liked: false,
      comments: [
        { id: 1, author: "EcoWarrior", text: "That's amazing!" },
        { id: 2, author: "GreenTechPro", text: "Nice work!" },
      ],
      time: "2 hours ago",
    },
    {
      id: 2,
      author: "EcoWarrior",
      avatar: "EW",
      content:
        "Market prices are looking good today. Perfect time to list excess energy!",
      likes: 15,
      liked: false,
      comments: [],
      time: "5 hours ago",
    },
    {
      id: 3,
      author: "GreenTechPro",
      avatar: "GT",
      content:
        "Question: What's the best time to trade energy? I'm new to the platform and looking for tips.",
      likes: 31,
      liked: false,
      comments: [],
      time: "1 day ago",
    },
  ]);

  // 📝 Create new post
  const handlePost = () => {
    if (!newPost.trim()) return;

    const newPostObj = {
      id: Date.now(),
      author: "You",
      avatar: "U",
      content: newPost.trim(),
      likes: 0,
      liked: false,
      comments: [],
      time: "Just now",
    };

    setPosts([newPostObj, ...posts]);
    setNewPost("");
  };

  // ❤️ Handle like and double-like (unlike)
  const handleLike = (postId: number) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked }
          : p
      )
    );
  };

  let clickTimeout: NodeJS.Timeout | null = null;

  const handleClick = (postId: number) => {
    // single click → like
    if (clickTimeout) {
      // double click detected → unlike
      clearTimeout(clickTimeout);
      clickTimeout = null;
      handleLike(postId); // double click toggles again
    } else {
      clickTimeout = setTimeout(() => {
        handleLike(postId); // single click toggles once
        clickTimeout = null;
      }, 250); // 250ms window to detect double click
    }
  };

  // 💬 Add comment to a post
  const handleAddComment = (postId: number) => {
    const text = commentText[postId]?.trim();
    if (!text) return;

    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: Date.now(),
                  author: "You",
                  text,
                },
              ],
            }
          : p
      )
    );
    setCommentText((prev) => ({ ...prev, [postId]: "" }));
  };

  return (
    <div className="min-h-screen gradient-cosmic">
      <div className="mr-64 p-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">Community</h1>
            <p className="text-muted-foreground">
              Connect with other energy traders
            </p>
          </header>

          {/* New Post Section */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow mb-6 animate-slide-up">
            <h3 className="text-lg font-bold mb-4">Share with the community</h3>
            <Textarea
              placeholder="What's on your mind?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="mb-4 min-h-24"
            />
            <Button className="w-full" onClick={handlePost}>
              Post
            </Button>
          </Card>

          {/* Posts Feed */}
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
                      <span className="text-sm text-muted-foreground">
                        {post.time}
                      </span>
                    </div>

                    <p className="text-foreground mb-4">{post.content}</p>

                    {/* Like & Comment Buttons */}
                    <div className="flex items-center gap-6 mb-4">
                      <button
                        onClick={() => handleClick(post.id)}
                        className={`flex items-center gap-2 transition-colors ${
                          post.liked
                            ? "text-red-500"
                            : "text-muted-foreground hover:text-accent"
                        }`}
                      >
                        <Heart
                          className={`h-5 w-5 transition-transform ${
                            post.liked ? "fill-red-500" : ""
                          }`}
                        />
                        <span>{post.likes}</span>
                      </button>

                      <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                        <MessageCircle className="h-5 w-5" />
                        <span>{post.comments.length}</span>
                      </button>

                      <button className="flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors">
                        <Share2 className="h-5 w-5" />
                        Share
                      </button>
                    </div>

                    {/* Comment Section */}
                    <div className="space-y-3">
                      {post.comments.map((c) => (
                        <div
                          key={c.id}
                          className="flex items-start gap-2 text-sm bg-muted/20 p-2 rounded-lg"
                        >
                          <span className="font-semibold">{c.author}:</span>
                          <span>{c.text}</span>
                        </div>
                      ))}

                      {/* Add Comment */}
                      <div className="flex items-center gap-2 mt-2">
                        <Input
                          placeholder="Write a comment..."
                          value={commentText[post.id] || ""}
                          onChange={(e) =>
                            setCommentText({
                              ...commentText,
                              [post.id]: e.target.value,
                            })
                          }
                          className="flex-1"
                        />
                        <Button
                          size="sm"
                          onClick={() => handleAddComment(post.id)}
                        >
                          Post
                        </Button>
                      </div>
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
