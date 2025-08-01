import React, { useState } from 'react';
import { Container, Typography, Divider } from '@mui/material';
import ShortenerForm from './components/ShortenerForm';
import ShortenedLinksList from './components/ShortenedLinksList';
import Statistics from './components/Statistics';
import loggerMiddleware from './logger/loggerMiddleware';

function App() {
  const [shortenedLinks, setShortenedLinks] = useState([]);
  const [analytics, setAnalytics] = useState([]);

  const handleShorten = async (formDataArray) => {
    loggerMiddleware('Shorten URLs request', formDataArray);
    const results = formDataArray.map((data, index) => ({
      id: index,
      original: data.url,
      short: `http://localhost:3000/${data.shortcode || Math.random().toString(36).substring(2, 7)}`,
      expiresAt: new Date(Date.now() + data.validity * 60000).toLocaleString(),
      clicks: 0,
    }));
    setShortenedLinks(results);
    loggerMiddleware('Shorten result', results);
  };

  const handleClick = (link) => {
    const updatedAnalytics = [...analytics, {
      url: link.short,
      timestamp: new Date().toLocaleString(),
      source: 'Direct click',
      location: 'India (approx)',
    }];
    setAnalytics(updatedAnalytics);
    link.clicks += 1;
  };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>React URL Shortener</Typography>
      <ShortenerForm onSubmit={handleShorten} />
      <Divider sx={{ my: 2 }} />
      <ShortenedLinksList links={shortenedLinks} onClickLink={handleClick} />
      <Divider sx={{ my: 2 }} />
      <Statistics analytics={analytics} />
    </Container>
  );
}

export default App;
