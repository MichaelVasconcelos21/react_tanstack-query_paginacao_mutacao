import { PostType } from "@/types/PostType";
import { UserType } from "@/types/UserType";
import axios from "axios";

const req = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getPosts = async (
  limit: number = 10,
  start: number = 0
): Promise<PostType[]> => {
  const result = await req.get(`/posts?_limit=${limit}&_start=${start}`);
  return result.data;
};

export const getPost = async (id: number): Promise<PostType> => {
  const result = await req.get(`/posts/${id}`);
  return result.data;
};

export const getUsers = async (): Promise<UserType[]> => {
  const result = await req.get("/users");
  return result.data;
};

export const addPost = async (
  data: Omit<PostType, "id">
): Promise<PostType> => {
  const result = await req.post("/posts", data);
  return result.data;
};
