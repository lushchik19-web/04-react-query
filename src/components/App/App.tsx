import { useQuery, keepPreviousData } from "@tanstack/react-query";

// import { Alert, Flex, Pagination, Spin } from "antd";

import { useState } from "react";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import ReactPaginateModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";
import type { ComponentType } from "react";
import toast from "react-hot-toast";

import css from "./App.module.css";

type ModuleWithDefault<T> = { default: T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<
    ComponentType<ReactPaginateProps>
  >
).default;

export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const { data, error, isFetching, isLoading, isSuccess, isError } = useQuery({
    queryKey: ["query", query, page],
    queryFn: () => fetchMovies(query!, page),
    enabled: query !== "",
    // staleTime: 60 * 1000, // 1 minute in milliseconds означає скільки дані будуть жити
    placeholderData: keepPreviousData, //зберігаємо попередні значення
  });

  const handleSearch = async (query: string) => {
    setQuery(query);
    setPage(1);
  };

  const handlePageChange = ({ selected }: { selected: number }) => {
    setPage(selected + 1);
  };

  const handleSelect = (movie: Movie): void => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  return (
    <>
      <SearchBar onSubmit={handleSearch} />
      {!isLoading && !isError && data?.results.length > 0 && (
        <MovieGrid onSelect={handleSelect} movies={data?.results} />
      )}

      {isSuccess && data.total_pages > 1 && (
        <ReactPaginate
          pageCount={data?.total_pages ?? 0}
          onPageChange={handlePageChange}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}

      {isModalOpen && selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      {isLoading === true && <Loader />}
      {isError === true && <ErrorMessage />}
    </>
  );
}
