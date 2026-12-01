import React from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;
const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;

const useGif = (tag) => {

    const [gif, setGif] = useState('');
    const [loading, setLoading] = useState(false);

    async function fetchGif(){
      try{
        setLoading(true);
        
        // const res = await axios.get(url);
        // console.log(res.data);
        const {data} = await axios.get(tag ? `${url}&tag=${tag}` : url);
        const imageSource = data.data.images.downsized_large.url;
        setGif(imageSource);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    useEffect(() => {
        fetchGif();

    }, [])

    return {gif, loading, fetchGif};
    
}

export default useGif
