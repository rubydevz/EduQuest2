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
  likes?: number;
  comments?: number;
  shares?: number;
  views?: number;
  date: string;
  commentList?: Array<{ id: string; author: string; date: string; content: string; likes: number }>;
}

type PostsContextType = {
  posts: Post[];
  createPost: (p: Omit<Post, "id" | "date" | "author">) => Post;
  updatePost: (id: string, updates: Partial<Omit<Post, "id" | "author" | "date">>) => Post | null;
  deletePost: (id: string) => void;
};

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const raw = sessionStorage.getItem("eduquest_posts");
      if (raw) {
        const parsed = JSON.parse(raw) as any[];
        return parsed.map(p => ({
          // normalize older/invalid entries
          id: p.id ?? nanoid(),
          author: p.author ?? "Aluno",
          date: p.date ?? new Date().toLocaleString("pt-BR"),
          title: p.title ?? "(Sem título)",
          content: p.content ?? "",
          excerpt: p.excerpt ?? "",
          image: p.image ?? undefined,
          discipline: p.discipline ?? undefined,
          hashtags: p.hashtags ?? [],
          likes: p.likes ?? 0,
          comments: p.comments ?? 0,
          shares: p.shares ?? 0,
          views: p.views ?? 0,
          commentList: p.commentList ?? [],
        } as Post));
      }
    } catch {}
    return INITIAL_POSTS.map(p => ({ ...p, content: p.content as string }));
  });

  useEffect(() => {
    try {
      sessionStorage.setItem("eduquest_posts", JSON.stringify(posts));
    } catch {}
  }, [posts]);

  const createPost = (p: Omit<Post, "id" | "date" | "author">) => {
    const newPost: Post = {
      id: nanoid(),
      author: user?.name ?? "Aluno",
      date: new Date().toLocaleString("pt-BR"),
      hashtags: [],
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      commentList: [],
      ...p,
    } as Post;
    setPosts(prev => [newPost, ...prev]);
    return newPost;
  };

  const updatePost = (id: string, updates: Partial<Omit<Post, "id" | "author" | "date">>) => {
    let updated: Post | null = null;
    setPosts(prev => {
      const next = prev.map(post => {
        if (post.id !== id) return post;
        updated = { ...post, ...updates } as Post;
        return updated;
      });
      return next;
    });
    return updated;
  };

  const deletePost = (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  return <PostsContext.Provider value={{ posts, createPost, updatePost, deletePost }}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
}

export default PostsContext;
