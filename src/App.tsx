import { useState } from 'react'
import './App.css'

import polygon from './assets/images/polygon-dark-teal.svg'
import triangle from './assets/images/triangle.svg'
import star from './assets/images/star.svg'
import whiteImage from './assets/images/whiteImage.jpeg'
import blue from './assets/images/blue.png'
import purple from './assets/images/pruple.png'
import testColor from './assets/images/testcolor.png'
import black from './assets/images/black.jpg'
import litedark from './assets/images/lite-darck.jpg'
import liteGray from './assets/images/lithegray.jpg'
import medGray from './assets/images/meduim-gray.jpg'

import { ImagesBrightnesseDetect } from './imageBrithnesDetecion/ImagesBrightnesseDetect'

function App() {
   const [isSvg, setIsSvg] = useState<number[]>([]);

   const images = [medGray, liteGray, polygon, triangle, star, whiteImage, blue, testColor, purple, black, litedark]

   return (
    
      <div className="min-h-screen bg-gray-100 py-10 px-6">
         <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
            🧠 Image Brightness Detection Demo
         </h1>
         <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">

            {
               images.map((i, n) => (

                  < ImagesBrightnesseDetect src={i} index={n}  setIsSvg={setIsSvg} />
               ))
            }
         </div>
          <footer className="mt-12 text-center text-sm text-gray-500">
        Built with React + Tailwind CSS
      </footer>
      </div>
   )
}

export default App
