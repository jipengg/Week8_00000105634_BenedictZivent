import axios from "axios";

const ENV = process.env.EXPO_PUBLIC_API_URL;

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: ENV,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getPosts = () => {
  return axiosInstance.get("posts");
};

export const getPostDetail = (id: number) => {
  return axiosInstance.get(`posts/${id}`);
};

export const getUserDetail = (id: number) => {
  return axiosInstance.get(`users/${id}`);
};

export const getComments = (postId: number) => {
  return axiosInstance.get(`posts/${postId}/comments`);
};

export const postData = (data: {
  title: string;
  body: string;
  userId: number;
}) => {
  return axiosInstance.post("posts", data);
};
