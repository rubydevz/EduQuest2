import React, { createContext, useContext, useEffect, useState } from "react";
import { POSTS as INITIAL_POSTS } from "@/lib/mockData";
import { nanoid } from "nanoid";
import { useAuth } from "./AuthContext";

export interface Post {
  id: string;
  author: string;
  authorRole?: string;
  discipline?: string;
  title: string;
  excerpt?: string;
  content: string; // HTML or markdown
  image?: string;
  hashtags?: string[];
  date: string;
}

type PostsContextType = {
  posts: Post[];
  createPost: (p: Omit<Post, "id" | "date" | "author">) => Post;
};

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const raw = localStorage.getItem("eduquest_posts");
      if (raw) return JSON.parse(raw) as Post[];
    } catch {}
    return INITIAL_POSTS.map(p => ({ ...p, content: p.content as string }));
  });

  useEffect(() => {
    try {
      localStorage.setItem("eduquest_posts", JSON.stringify(posts));
    } catch {}
  }, [posts]);

  const createPost = (p: Omit<Post, "id" | "date" | "author">) => {
    const newPost: Post = {
      id: nanoid(),
      author: user?.name ?? "Aluno",
      date: new Date().toLocaleString("pt-BR"),
      ...p,
    };
    setPosts(prev => [newPost, ...prev]);
    return newPost;
  };

  return <PostsContext.Provider value={{ posts, createPost }}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
}

export default PostsContext;
