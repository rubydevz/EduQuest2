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
      localStorage.setItem("eduquest_posts", JSON.stringify(posts));
    } catch {}
  }, [posts]);

  const createPost = (p: Omit<Post, "id" | "date" | "author">) => {
    const newPost: Post = {
      id: nanoid(),
      author: user?.name ?? "Aluno",
      date: new Date().toLocaleString("pt-BR"),
      // ensure defaults so UI doesn't encounter undefined fields
      hashtags: (p as any).hashtags ?? [],
      likes: (p as any).likes ?? 0,
      comments: (p as any).comments ?? 0,
      shares: (p as any).shares ?? 0,
      views: (p as any).views ?? 0,
      commentList: (p as any).commentList ?? [],
      ...p,
    } as any;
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
