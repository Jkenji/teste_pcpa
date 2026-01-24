"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";

import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  TextField,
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
  const [search, setSearch] = useState("");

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

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box p={4} textAlign="center">
      {/* LOGO / TITLE */}
      <Card
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          px: 4,
          py: 2,
          mb: 3,
          borderRadius: 10,
          backgroundColor: "rgb(159, 49, 37)",
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="white">
          NextFlix
        </Typography>
      </Card>

      <Box maxWidth={400} mx="auto" mb={4}>
        <TextField
          fullWidth
          placeholder="Search a movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            "& input": {
              color: "white",
            },
            "& input::placeholder": {
              color: "gray",
              opacity: 1,
            },
            "& .MuiOutlinedInput-root": {
              borderRadius: "32px",
              "& fieldset": { borderColor: "gray" },
              "&:hover fieldset": { borderColor: "gray" },
              "&.Mui-focused fieldset": { borderColor: "gray" },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "gray" }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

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
        {filteredMovies.map((movie) => (
          <Link
            key={movie.id}
            href={`/filme/${movie.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <Card
              sx={{
                cursor: "pointer",
                overflow: "hidden",
                transition: "all 0.3s ease",
                backgroundColor: "rgb(22,22,22)",

                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
                },

                "&:hover img": {
                  transform: "scale(1.00)",
                },
              }}
            >
              <CardMedia
                component="img"
                image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                sx={{
                  transition: "transform 0.3s ease",
                }}
              />

              <CardContent
                sx={{
                  backgroundColor: "rgb(22,22,22)",
                  py: 1.5,
                }}
              >
                <Typography
                  className="movie-title"
                  textAlign="center"
                  fontWeight="bold"
                  color="white"
                  variant="body2"
                  sx={{
                    transition: "all 0.3s ease",
                  }}
                >
                  {movie.title}
                </Typography>
              </CardContent>
            </Card>
          </Link>
        ))}
      </Box>

      {filteredMovies.length === 0 && (
        <Box
          sx={{
            minHeight: "50vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="h4" fontWeight="bold" color="error">
            Movie not found :/
          </Typography>
        </Box>
      )}
    </Box>
  );
}