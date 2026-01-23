"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
} from "@mui/material";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

interface TMDBResponse {
  results: Movie[];
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchMovies = async () => {
      const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

      const response = await axios.get<TMDBResponse>(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
      );

      setMovies(response.data.results);
    };

    fetchMovies();
  }, []);

  return (
    <Box p={4}>
      <Typography
        variant="h4"
        //fontWeight="bold"
        textAlign="center"
        mb={3}
      >
        Popular Movies
      </Typography>

      {/* Grid feito com CSS puro via sx */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: 2,
        }}
      >
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movie/${movie.id}`}>
            <Card sx={{ cursor: "pointer" }}>
              <CardMedia
                component="img"
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />

              <CardContent>
                <Typography textAlign="center">
                  {movie.title}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Box>
    </Box>
  );
} //950396