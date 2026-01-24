"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import StarRateIcon from '@mui/icons-material/StarRate';

import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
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
    <Box p={4} maxWidth="600px" mx="auto" textAlign="center">

      <Card
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          px: 4,
          py: 2,
          borderRadius: 10,
          backgroundColor: "rgb(159, 49, 37)",
          mb: 3,
        }}
      >
        <Typography color="white" variant="h5" fontWeight="bold">
          {movie.title}
        </Typography>
      </Card>

      <Box
        component="img"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        sx={{
          width: "100%",
          borderRadius: 3,
          mb: 3,
        }}
      />

      <Card
        sx={{
          backgroundColor: "rgb(22,22,22)",
          borderRadius: 4,
          boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
          mb: 3,
        }}
      >
        <CardContent>
          <Typography
            color="white"
            sx={{
              lineHeight: 1.6,
              textAlign: "left",
            }}
          >
            {movie.overview}
          </Typography>
        </CardContent>
      </Card>

      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        gap={0.5}
        mb={3}
      >
        <StarRateIcon sx={{ color: "#f5c518" }} />
        <Typography fontWeight="bold" color="white">
          Rating: {movie.vote_average.toFixed(1)}
        </Typography>
      </Box>

      <Box textAlign="center">
        <Button
          component={Link}
          href={`/assistir/${id}`}
          variant="contained"
          sx={{
            color: "white",
            px: 4,
            py: 1.2,
            borderRadius: 6,
          }}
        >
          Watch Now
        </Button>
      </Box>
    </Box>
  );
}