import React, { useState, useEffect } from 'react'
import axios from 'axios';
import Spinner from './Spinner';
import useGif from '../hooks/useGif';

const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;


const Tag = () => {
    const [tag, setTag] = useState('');
    // const [gif, setGif] = useState('');
    // const [loading, setLoading] = useState(false);

    // async function fetchGif(){
    //   try{
    //     setLoading(true);
    //     const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
    //     const res = await axios.get(url);
    //     // console.log(res.data);
    //     // const data = await axios.get(url);
    //     const imageSource = res.data.data.images.downsized_large.url;
    //     setGif(imageSource);
    //   } catch (err) {
    //     console.log(err);
    //   } finally {
    //     setLoading(false);
    //   }
    // }

    // useEffect(() => {
    //     fetchGif();

    // }, []);


    const {gif, loading , fetchGif} = useGif(tag);


    function clickHandler(tag) {
        fetchGif();
    }


    
  return (
    <div className='w-1/2  bg-blue-500 rounded border-black
    flex flex-col item-center gap-y-5 mt-[15px]'>
        <h1 className='mt-[15px] text-2xl underLine uppercase font-bold'>  Random {tag} Gif</h1>


    {
        loading ? (<Spinner/>) : (gif && <img src = {gif} width="450"/> )
    }
        

        <input
          className='w-10/12 text-lg py-2 rounded-lg mb-[3px] text-center'
          onChange={(event) => setTag(event.target.value)}
          value={tag}
        />


        <button onClick={clickHandler}
        className="w-10/12 bg-yellow-200 text-lg py-2 rounded-lg mb-[20px]"
        >
            Generate
        </button>
    </div>
  );
};

export default Tag
