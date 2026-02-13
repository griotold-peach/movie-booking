import Link from "next/link";
import Image from "next/image";
import { Star, Clock } from "lucide-react";
import type { Movie } from "../lib/mock-data";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group block cursor-pointer"
    >
      <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-bg-card border border-border transition-all duration-300 group-hover:border-cta/50 group-hover:shadow-[0_0_30px_rgba(202,138,4,0.15)]">
        <Image
          src={movie.poster}
          alt={movie.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

        {/* Age rating badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-cta/90 text-bg text-xs font-semibold px-2 py-1 rounded-lg">
            {movie.ageRating}
          </span>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-heading text-lg text-text leading-tight mb-1">
            {movie.title}
          </h3>
          <p className="text-text-muted text-xs mb-2">{movie.titleEn}</p>
          <div className="flex items-center gap-3 text-xs text-text-muted">
            <span className="flex items-center gap-1 text-cta">
              <Star size={12} fill="currentColor" />
              {movie.rating}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {movie.duration}분
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
