import { useQuery } from "@tanstack/react-query";
import { getPost, getPosts } from "./api";
import { postsInitialData } from "@/data/postsInitialData";
import { queryClient } from "./queryClient";

export const usePosts = (limit: number, start: number) => {
  const query = useQuery({
    queryKey: ["posts", { limit, start }],
    queryFn: () => {
      return getPosts(limit, start);
    },
    placeholderData: postsInitialData,
  });
  return query;
};

export const usePost = (id: number) => {
  const query = useQuery({
    queryKey: ["posts", id],
    queryFn: () => getPost(id),
  });
  return query;
};
export const PostsPrefetch = (limit: number, start: number) => {
  return queryClient.prefetchQuery({
    queryKey: ["posts", { limit, start }],
    queryFn: () => {
      return getPosts(limit, start);
    },
  });
};
export const invalidatePost = () => {
  queryClient.invalidateQueries({
    queryKey: ["posts"],
  });
};
