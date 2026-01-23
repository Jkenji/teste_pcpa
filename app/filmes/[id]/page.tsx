// app/filmes/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

import {
  Box,
  Typography,
  Button,
} from "@mui/material";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  overview: string;
  vote_average: number;
}

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchMovie = async () => {
      const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

      const response = await axios.get<Movie>(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
      );

      setMovie(response.data);
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return (
      <Box p={4} textAlign="center">
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box p={4} maxWidth="600px" mx="auto">
      <Typography variant="h4" fontWeight="bold" textAlign="center">
        {movie.title}
      </Typography>

      <Box
        component="img"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        sx={{ width: "100%", borderRadius: 2, mt: 3 }}
      />

      <Typography mt={3}>{movie.overview}</Typography>

      <Typography mt={2} fontWeight="bold">
        Rating: {movie.vote_average}
      </Typography>

      <Box mt={4} textAlign="center">
        <Button
          component={Link}
          href={`/watch/${id}`}
          variant="contained"
          color="error"
        >
          Watch Now
        </Button>
      </Box>
    </Box>
  );
}