'use client'

import { useEffect, useState } from 'react';
import {Axios} from 'axios';
import {Link} from 'next/link';
import {
  Box,
  Grid, 
  Card,
  CardMedia,
  CardContent,
  Typography
} from '@mui/material';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect

return (
    
  );
}
