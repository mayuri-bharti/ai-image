import { useState } from "react";
import default_image from "../Assets/default_image.jpg";

const ImageGenerator = () => {

  const [image_url, setImage_url] = useState("/");
  const [prompt, setPrompt] = useState("");

  const imageGenerator = async () => {
    try {
      // fake AI image API
      const random = Math.floor(Math.random() * 1000);
      const url = `https://picsum.photos/400/400?random=${random}`;

      setImage_url(url);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-10">

        <h1 className="text-4xl font-semibold mb-10 text-center">
          AI Image <span className="text-pink-600">Generator</span>
        </h1>

        <div className="flex flex-col items-center mb-8">
          <div className="w-80 h-80 rounded-xl overflow-hidden shadow-md">
            <img
              src={image_url === "/" ? default_image : image_url}
              alt="Generated"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex items-center justify-center w-full max-w-md gap-2">

          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the image..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
          />

          <button
            onClick={imageGenerator}
            className="bg-pink-600 text-white px-5 py-2 rounded-lg"
          >
            Generate
          </button>

        </div>
      </div>
    </>
  );
};

export default ImageGenerator;