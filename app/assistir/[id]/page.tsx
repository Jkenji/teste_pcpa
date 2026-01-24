import axios from "axios";
import { Box, Card, Typography } from "@mui/material";

interface WatchMovieProps {
  params: Promise<{
    id: string;
  }>;
}

interface Movie {
  id: number;
  title: string;
}

export default async function WatchMovie({ params }: WatchMovieProps) {

  const { id } = await params;

  const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

  if (!API_KEY) {
    throw new Error("TMDB API KEY Inválida");
  }

  const embedUrl = `https://vidsrc.to/embed/movie/${id}`;

  const response = await axios.get<Movie>(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
  );

  const movie = response.data;

  return (
    <Box p={4} display="flex" flexDirection="column" alignItems="center">
       <Card
        sx={{
          display: "inline-flex",
          alignItems: 'center',
          justifyContent: 'center',
          px: 4,
          py: 2,
          mb: 3,
          borderRadius: 10,
          backgroundColor: "rgb(159, 49, 37)",
        }}
      >
      <Typography color="white" variant="h5" fontWeight="bold">
        {movie.title}
      </Typography>
      </Card>

      <Box width="100%" maxWidth="900px">
        <iframe
          src={embedUrl}
          width="100%"
          height="500"
          allowFullScreen
          style={{ border: "none", borderRadius: 12 }}
        />
      </Box>
    </Box>
  );
}