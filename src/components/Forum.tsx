import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ThumbsUp, Flag, Send } from 'lucide-react';

interface ForumPost {
  id: string;
  userId: string;
  userName: string;
  title: string;
  content: string;
  date: string;
  likes: number;
  replies: ForumReply[];
  tags: string[];
}

interface ForumReply {
  id: string;
  userId: string;
  userName: string;
  content: string;
  date: string;
  likes: number;
}

export function Forum() {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [newPost, setNewPost] = useState({ title: '', content: '', tags: [] });
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const tags = [
    'Admissions',
    'Academics',
    'Sports',
    'Infrastructure',
    'Faculty',
    'Events',
    'Transportation',
    'Safety'
  ];

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPost.title && newPost.content) {
      const post: ForumPost = {
        id: Date.now().toString(),
        userId: 'user-1', // Replace with actual user ID
        userName: 'John Doe', // Replace with actual user name
        title: newPost.title,
        content: newPost.content,
        date: new Date().toISOString(),
        likes: 0,
        replies: [],
        tags: selectedTags
      };
      setPosts([post, ...posts]);
      setNewPost({ title: '', content: '', tags: [] });
      setSelectedTags([]);
    }
  };

  return (
    <div className="bg-[#1a1a1a] rounded-xl p-6">
      <h2 className="text-2xl font-bold text-[#FFE145] mb-6">Community Forum</h2>

      {/* Create Post Form */}
      <form onSubmit={handleSubmitPost} className="mb-8">
        <div className="mb-4">
          <input
            type="text"
            placeholder="Post Title"
            value={newPost.title}
            onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
            className="w-full px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
          />
        </div>
        <div className="mb-4">
          <textarea
            placeholder="Write your post..."
            value={newPost.content}
            onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
            className="w-full px-4 py-2 bg-[#333333] rounded-lg text-white focus:ring-2 focus:ring-[#FF5A36] focus:outline-none"
            rows={4}
          />
        </div>
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTags(
                    selectedTags.includes(tag)
                      ? selectedTags.filter((t) => t !== tag)
                      : [...selectedTags, tag]
                  );
                }}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-[#FF5A36] text-white'
                    : 'bg-[#333333] text-gray-300 hover:bg-[#444444]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="px-6 py-2 bg-[#FF5A36] text-white rounded-lg hover:bg-[#ff4a23] transition-colors flex items-center"
        >
          <Send className="w-4 h-4 mr-2" />
          Post
        </button>
      </form>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#222222] p-4 rounded-lg"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-semibold text-white">{post.title}</h3>
              <div className="flex items-center space-x-2">
                <button className="text-gray-400 hover:text-[#FFE145]">
                  <ThumbsUp className="w-4 h-4" />
                </button>
                <span className="text-gray-400">{post.likes}</span>
              </div>
            </div>
            <div className="flex gap-2 mb-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-[#333333] rounded-full text-xs text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-gray-300 mb-4">{post.content}</p>
            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>{new Date(post.date).toLocaleDateString()}</span>
              <div className="flex items-center space-x-4">
                <button className="hover:text-[#FFE145] flex items-center">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  {post.replies.length} Replies
                </button>
                <button className="hover:text-[#FF5A36]">
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}