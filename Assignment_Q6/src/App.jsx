import React, {useState} from 'react'

function App(){
const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
];
const [currentIndex, setIndex] = useState(0)

const nextImage=()=>{
  if(currentIndex === images.length-1){
    setIndex(0);
  }
  else{
    setIndex(currentIndex+1);
  }
}

const prevImage=()=>{
  if(currentIndex === 0){
    setIndex(images.length-1);
  }
  else{
    setIndex(currentIndex-1);
  }
};
return(
  <>
  <h1>Image Slider</h1>
  <img
  src = {images[currentIndex]}
  alt = "slider"
  width = "500"
  />
  <br /><br/>
  <button onClick={nextImage}>NEXT</button>
  <button onClick={prevImage}>PREVIOUS</button>

  </>
)

}

export default App


