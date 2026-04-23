import { FaMusic, FaPause } from "react-icons/fa";
import { useRef, useState, useEffect } from "react";

export default function MusicPlayer() {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(true);

    useEffect(() => {
        audioRef.current.play().catch(() => { });
    }, []);

    const toggle = () => {
        if (playing) audioRef.current.pause();
        else audioRef.current.play();
        setPlaying(!playing);
    };

    return (
        <>
            <audio ref={audioRef} loop src="/music.mp3" />
            <button
                onClick={toggle}
                className="fixed bottom-5 right-5 bg-primary text-white p-4 rounded-full shadow-lg"
            >
                {playing ? <FaPause /> : <FaMusic />}
            </button>
        </>
    );
}