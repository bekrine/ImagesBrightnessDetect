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
        console.log(src)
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
        if (brightness <= 63) return { label: "Dark", color: "bg-gray-800 text-white" };
        if (brightness <= 127)
            return { label: "Dark-Medium", color: "bg-purple-600 text-white" };
        if (brightness <= 191)
            return { label: "Medium-Light", color: "bg-blue-400 text-white" };
        return { label: "Light-White", color: "bg-pink-300 text-black" };
    };
    
    const brightnessLabel = getBrightnessLabel(brightness);

    return (
        <div className="p-4 rounded-xl shadow-lg bg-gradient-to-tr from-gray-50 to-gray-200 flex flex-col items-center gap-3">
            <div className="relative w-[120px] h-[120px] flex items-center justify-center bg-gray-100 rounded-xl overflow-hidden">
                <img
                    ref={imgRef}
                    src={src}
                    alt="preview"
                    className={`max-w-full max-h-full object-contain `}
                />
            </div>
            <span
                className={`mt-3 px-3 py-1 text-sm font-semibold rounded-full ${brightnessLabel.color
                    }`}
            >
                {brightnessLabel.label}
            </span>
            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-yellow-400 transition-all duration-500"
                    style={{ width: `${(brightness / 255) * 100}%` }}
                />
            </div>
            <span className="text-sm text-gray-600">Brightness: {Math.floor(brightness)}</span>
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