import axios from "axios";

const API = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

export const getPosts = async () => {
  const res = await API.get("/posts");
  return res.data;
};

export const getPostDetail = async (id: string) => {
  const res = await API.get(`/posts/${id}`);
  return res.data;
};

export const getUser = async (userId: number) => {
  const res = await API.get(`/users/${userId}`);
  return res.data;
};

export const getComments = async (postId: string) => {
  const res = await API.get(`/posts/${postId}/comments`);
  return res.data;
};

export const postData = async (data: any) => {
  const res = await API.post("/posts", data);
  return res.data;
};