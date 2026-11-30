import { Suspense } from "react";
import { MovieDetailPage } from "@/views/movies/movie-detail-page";

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="p-20 text-sm text-[#606774]">불러오는 중...</main>
      }
    >
      <MovieDetailPage />
    </Suspense>
  );
}