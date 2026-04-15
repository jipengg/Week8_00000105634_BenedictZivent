import { getPosts } from '@/services/api';
import React, { createContext, useCallback, useState } from 'react';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface PostContextType {
  posts: Post[];
  fetchPosts: () => void;
  addPostToFront: (post: Post) => void;
}

export const PostContext = createContext<PostContextType>({
  posts: [],
  fetchPosts: () => {},
  addPostToFront: () => {},
});

export const PostProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchPosts = useCallback(() => {
    getPosts().then((res) => {
      const sorted = res.data.sort((a: Post, b: Post) => b.id - a.id).slice(0, 8);
      setPosts(sorted);
    }).catch((error) => {
      console.log("error", error);
    });
  }, []);

  const addPostToFront = useCallback((newPost: Post) => {
    setPosts((prevPosts) => {
      const newPosts = [newPost, ...prevPosts];
      return newPosts.slice(0, 8);
    });
  }, []);

  return (
    <PostContext.Provider value={{ posts, fetchPosts, addPostToFront }}>
      {children}
    </PostContext.Provider>
  );
};
