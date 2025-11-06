import { useState } from 'react'
import './App.css'


import { ImagesBrightnesseDetect } from './imageBrithnesDetecion/ImagesBrightnesseDetect'

function App() {
   const [isSvg, setIsSvg] = useState<number[]>([]);
 const [imageInfo, setImageInfo] = useState<any>(null);

   const handleImageUpload=(e:React.ChangeEvent<HTMLInputElement>)=>{
         const file=e.target?.files?.[0]
         if(!file)return
         const src= URL.createObjectURL(file)
          setImageInfo({
          name: file.name,
          type: file.type,
          src: src,
        });
   }
  

   return (
    
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-6">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl">
        <h1 className="text-2xl font-bold text-center mb-2 text-gray-800">
          🖼️ Image Brightness Analyzer
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Upload an image to automatically detect how bright or dark it is.
        </p>
        <label
          htmlFor="fileUpload"
          className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition"
        >
          <span className="text-gray-500 text-sm">
            📤 Click or drag your image here
          </span>
          <input
            id="fileUpload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
        {imageInfo && (
          <div className="mt-6 flex flex-col items-center text-center space-y-4">
            <ImagesBrightnesseDetect
              index={1}
              setIsSvg={setIsSvg}
              src={imageInfo.src}
            />

            <div className="text-gray-700 space-y-1">
              <p>
                <strong>📁 Name:</strong> {imageInfo.name}
              </p>
              <p>
                <strong>🧾 Type:</strong> {imageInfo.type}
              </p>
            </div>

            <p className="text-xs text-gray-400 italic">
              ⚡ Automatically analyzed using canvas pixel brightness
            </p>
          </div>
        )}
      </div>

      <footer className="mt-8 text-center text-gray-400 text-sm">
        Built with <span className="text-blue-500 font-medium">React</span> ⚛️ +{" "}
        <span className="text-sky-500 font-medium">Tailwind CSS</span> 💨
      </footer>
    </div>
   )
}

export default App
