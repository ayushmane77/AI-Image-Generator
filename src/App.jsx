
// import { useState } from "react";
// // import { cn } from '../lib/utils';

// function App() {
//   const [prompt, setPrompt] = useState("");
//   const [imageUrl, setImageUrl] = useState(null);
//   const [loading, setLoading] = useState(false);

//   async function generateImage() {
//     if (!prompt.trim()) return;
//     setLoading(true);
//     setImageUrl(null);

//     try {
      
//       const response = await fetch("https://clipdrop-api.co/text-to-image/v1", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "x-api-key": import.meta.env.VITE_CLIPDROP_API_KEY,
//         },
//         body: JSON.stringify({
//           prompt: prompt,
//           // You can also add optional parameters like:
//           // "width": 512,
//           // "height": 512,
//           // "steps": 30,
//           // "guidance": 7
//         }),
//       });

//       if (!response.ok) {
//         console.log(response);
        
//         throw new Error("Failed to generate image");
//       }

//       const blob = await response.blob();
//       const url = URL.createObjectURL(blob);
//       setImageUrl(url);

//     } catch (error) {
//       console.error(error);
//       alert("Error generating image");

//     } finally {
//       setLoading(false);
//     }
//   }

//   async function removeBackGround(){
//     setLoading(true);
//     try{

//     const imgResponse = await fetch(imageUrl);
//     const imageBlob = await imgResponse.blob(); 

//     // Prepare FormData
//     const formData = new FormData();
//     formData.append("image_file", imageBlob, "image.png");  // required!
//       const newImage = await fetch('https://clipdrop-api.co/remove-background/v1',{
//         method:'POST',
//         headers:{
          
//           'x-api-key': import.meta.env.VITE_CLIPDROP_API_KEY,
//         },
//         body:formData

//       });

//       if(!newImage.ok){
//         throw new Error("Failed to generate image");
//         // alert("not applied");
//       }
//       const Blob = await newImage.blob();
//       const filteredImageURL = URL.createObjectURL(Blob);
//       setImageUrl(filteredImageURL);
//     }catch(e){
//       console.log(e);
//       alert("error generating image");
      
//     }finally{
//       setLoading(false);

//     }
//   }

//   return (
//     <div style={{ padding: "20px"}}>
//       <h1>ClipDrop Text-to-Image</h1>
//       <input
//         type="text"
//         value={prompt}
//         onChange={(e) => setPrompt(e.target.value)}
//         placeholder="Enter a prompt"
//         style={{ width: "300px", marginRight: "10px" }}
//       />
//       <button onClick={generateImage}>Generate</button>

//       {loading && <p>Generating...</p>}

//       {imageUrl && (
//         <div>
//           <img
//             src={imageUrl}
//             alt="Generated"
//             style={{ marginTop: "20px", maxWidth: "512px" }}
//           />
//           <br />
//           <div style={{
//             display:"flex",
//             gap:"20px"
//           }}>
//           <button onClick={removeBackGround}>Remove background</button>
//           <button><a href={imageUrl} download="downloaded_image" >download</a> </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


import { useState } from "react";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generateImage() {
    if (!prompt.trim()) return;
    setLoading(true);
    setImageUrl(null);

    try {
      const response = await fetch("https://clipdrop-api.co/text-to-image/v1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": import.meta.env.VITE_CLIPDROP_API_KEY,
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) throw new Error("Failed to generate image");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setImageUrl(url);
    } catch (error) {
      console.error(error);
      alert("Error generating image");
    } finally {
      setLoading(false);
    }
  }

  async function removeBackGround() {
    if (!imageUrl) return;
    setLoading(true);

    try {
      const imgResponse = await fetch(imageUrl);
      const imageBlob = await imgResponse.blob();

      const formData = new FormData();
      formData.append("image_file", imageBlob, "image.png");

      const newImage = await fetch("https://clipdrop-api.co/remove-background/v1", {
        method: "POST",
        headers: {
          "x-api-key": import.meta.env.VITE_CLIPDROP_API_KEY,
        },
        body: formData,
      });

      if (!newImage.ok) throw new Error("Failed to remove background");

      const blob = await newImage.blob();
      const filteredImageURL = URL.createObjectURL(blob);
      setImageUrl(filteredImageURL);
    } catch (e) {
      console.log(e);
      alert("Error removing background");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1 className="title">AI Image Generator</h1>

      <div className="input-section">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter a creative prompt..."
        />
        <button onClick={generateImage}>Generate</button>
      </div>

      {loading && <p className="loading">Generating...</p>}

      {imageUrl && (
        <div className="image-section">
          <img src={imageUrl} alt="Generated" />

          <div className="btn-group">
            <button onClick={removeBackGround}>Remove Background</button>
            <a href={imageUrl} download="generated_image">
              <button>Download</button>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

