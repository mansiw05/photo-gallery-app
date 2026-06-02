import { useState , useEffect } from "react";
export default function useFetchPhotos(url){
const [photos,setPhotos] = useState([]);
const [loading,setLoading] = useState(false);
const [error,setError] = useState(null);
useEffect(()=>{
    if (!url) return;
    fetchPhoto();
},[url])
 
async function fetchPhoto(){
   try{
    setLoading(true);
    let res = await fetch(url);
     if (!res.ok) {
        throw new Error("Network Error");
      }
    let data = await res.json();
  console.log(data);
  setPhotos(data);
  setError(null);
   }
   catch(err){
    setError(err.message);
   }
   finally{
    setLoading(false);
   }
}

return{photos,loading,error}
}