import { useEffect, useRef, useState } from "react";


export const ImagesBrightnesseDetect = ({ src, index, setIsSvg }:
    { src: string, index: number, setIsSvg: React.Dispatch<React.SetStateAction<number[]>> }) => {
    const [brightness, setBrightness] = useState(0);
    const imgRef = useRef<HTMLImageElement>(null);



    useEffect(() => {
        if (!src) return;

        let finalSrc = src;
        const sharedCanvas = document.createElement("canvas");
        const ctx = sharedCanvas.getContext("2d");

        const isSvg = src.endsWith('.svg') || src.startsWith('data:image/svg')
        
        const loadAndAnalyze = async () => {

            if (isSvg) {
                finalSrc = await svgToPng(src)
                setIsSvg(prev => [...prev, index])
            }
        }

        const img = new Image()
        img.crossOrigin = "anonymous";
        img.src = finalSrc;

        img.onload = () => {
            const brightness = getImageBrightnesse(img, sharedCanvas, ctx!);
            setBrightness(brightness)
        }


        loadAndAnalyze();
    }, [src]);

   const getBrightnessLabel = (brightness: number) => {
    if (brightness <= 63) return { label: "Dark", color: "from-gray-800 to-gray-600" };
    if (brightness <= 127)
      return { label: "Dark-Medium", color: "from-purple-700 to-purple-500" };
    if (brightness <= 191)
      return { label: "Medium-Light", color: "from-blue-500 to-blue-300" };
    return { label: "Light-White", color: "from-pink-400 to-pink-200" };
  };
    
    const brightnessLabel = getBrightnessLabel(brightness);

    return (
         <div className="p-6 rounded-2xl bg-white/80 backdrop-blur-lg shadow-[0_8px_30px_rgb(0,0,0,0.05)] border border-gray-100 flex flex-col items-center transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_40px_rgb(0,0,0,0.08)]">
      
      <div className="relative w-[140px] h-[140px] flex items-center justify-center bg-gradient-to-tr from-gray-50 to-gray-200 rounded-xl overflow-hidden border border-gray-100">
        <img
          ref={imgRef}
          src={src}
          alt="preview"
          className="max-w-full max-h-full object-contain transition-transform duration-500 hover:scale-110"
        />
      </div>

     
      
      <div
        className={`mt-4 px-4 py-1 text-sm font-semibold rounded-full text-white bg-gradient-to-r ${brightnessLabel.color} shadow-md`}
      >
        {brightnessLabel.label}
      </div>

     
      <div className="w-40 h-3 mt-4 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 transition-all duration-700"
          style={{ width: `${(brightness / 255) * 100}%` }}
        />
      </div>

      
      <span className="mt-2 text-sm font-medium text-gray-700 tracking-wide">
        Brightness: <span className="text-gray-900">{Math.floor(brightness)}</span>
      </span>
    </div>
    )
}

export const getImageBrightnesse = (img: HTMLImageElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {

    const w = Math.min(img.naturalWidth, 10)
    const h = Math.min(img.naturalHeight, 10)

    canvas.width = w
    canvas.height = h

    ctx?.drawImage(img, 0, 0, w, h)
    const data = ctx?.getImageData(0, 0, w, h).data
    if (!data) return 0

    let sum = 0

    const totalPixels = data.length / 4

    for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]

        sum += r * 0.299 + g * 0.587 + b * 0.114
    }

    return sum / totalPixels
}

export const svgToPng = async (url: string): Promise<string> => {
    let svgText = ''

    if (url.startsWith('data:image/svg')) {
        const [header, dataPart] = url.split(',')

        if (header.includes(';base64')) {
            svgText = atob(dataPart)
        } else {
            svgText = decodeURIComponent(dataPart)
        }

    } else {
        const respance = await fetch(url)
        svgText = await respance.text()
    }
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" })
    return URL.createObjectURL(blob)
}

export const brightnessType = (brightness: number) => {
    let brightnessTypeForImage = ''

    if (Math.floor(brightness) <= 63) {
        brightnessTypeForImage = "Dark";
    } else if (Math.floor(brightness) <= 127) {
        brightnessTypeForImage = 'Dark-medium'
    } else if (Math.floor(brightness) <= 191) {
        brightnessTypeForImage = 'Medium-light'
    } else {
        brightnessTypeForImage = ' Light-white '
    }

    return brightnessTypeForImage
}