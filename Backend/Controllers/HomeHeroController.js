import axios from 'axios';

// IMPORTANT: Set your Pexels API key as an environment variable for security.
// Example: process.env.PEXELS_API_KEY
const PEXELS_API_KEY = process.env.PEXELS_API_KEY;

export const randomHeroImage = async (req, res) => {
  try {
    if (!PEXELS_API_KEY) {
      return res.status(500).json({ error: 'Pexels API key not set.' });
    }
    
    const query = 'nature calm landscape mind';
    const response = await axios.get(`https://api.pexels.com/v1/search?query=${query}&per_page=15`, {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });

    const photos = response.data.photos;

    if (!photos || photos.length === 0) {
      return res.status(404).json({ error: 'No images found.' });
    }

    // Select a random image from the fetched list
    const randomIndex = Math.floor(Math.random() * photos.length);
    const randomPhoto = photos[randomIndex];

    // Get the URL of the large image
    const imageUrl = randomPhoto.src.large;

    res.json({ imageUrl });
  } catch (error) {
    console.error('Error fetching image from Pexels:', error);
    res.status(500).json({ error: 'Failed to fetch image from Pexels API' });
  }
};