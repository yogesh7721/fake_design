import { useState } from "react";

export default function Gallery() {
    const [img, setImg] = useState(null);
    const images = ["/1.jpg", "/2.jpg", "/3.jpg"];

    return (
        <div className="p-10 grid grid-cols-3 gap-4">
            {images.map((src) => (
                <img
                    key={src}
                    src={src}
                    onClick={() => setImg(src)}
                    className="cursor-pointer hover:scale-110 transition"
                />
            ))}

            {img && (
                <div onClick={() => setImg(null)} className="fixed inset-0 bg-black/80 flex items-center justify-center">
                    <img src={img} className="max-h-[80%]" />
                </div>
            )}
        </div>
    );
}