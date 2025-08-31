"use client";

import { useAddPost } from "@/utils/mutations";
import { usePosts, PostsPrefetch } from "@/utils/queries";
import { useEffect, useState } from "react";

export default function Home() {
  useEffect(() => {
    document.title = "React Tanstack Query - Páginação e Mutação";
  });
  const limit = 10;
  const [page, setPage] = useState(0);
  const addPost = useAddPost();
  useEffect(() => {
    PostsPrefetch(limit, (page + 1) * limit);
  }, [page]);
  const posts = usePosts(limit, page * limit);
  const handlePrevButton = () => {
    setPage(page === 0 ? 0 : page - 1);
  };
  const handleNextButton = () => {
    setPage(page + 1);
  };

  const handleAddButton = () => {
    const data = { userId: 7, body: "Corpo de teste", title: "Teste" };
    addPost.mutate(data);
  };
  const templateButton =
    "text-black text-sm md:text-lg border-4 border-blue-800 bg-blue-400 hover:bg-blue-900 rounded-full mx-1 p-1";
  return (
    <div className="container mx-auto bg-blue-950">
      <div className="border border-white p-3 text-2xl flex flex-col i ">
        <div className="mx-auto">Lista de posts</div>
        <div>Itens por página: {limit} </div>
        <div>Página atual: {page + 1} </div>
        <div className="mx-auto">
          <button onClick={handlePrevButton} className={templateButton}>
            Página Anterior
          </button>
          <button
            disabled={addPost.isPending}
            onClick={handleNextButton}
            className={templateButton}
          >
            Próxima Página
          </button>
        </div>
      </div>
      <div className="border border-white p-3 my-3 flex flex-col items-center">
        <h1 className="text-xl ">Adicionar Novo Post</h1>
        <button className={templateButton} onClick={handleAddButton}>
          Adicionar
        </button>
      </div>
      {posts.isLoading && "Carregando"}
      <ul className="">
        {posts.data &&
          posts.data.map((item) => (
            <li key={item.id} className="border border-white p-2 md:p-4 my-1">
              <h1 className="text-xl text-center mb-2">{item.title}</h1>
              <p className="text-white/80">{item.body}</p>
            </li>
          ))}
      </ul>
    </div>
  );
}
