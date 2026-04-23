import { useEffect, useState } from "react";

export default function Countdown() {
    const [time, setTime] = useState(0);

    useEffect(() => {
        const target = new Date("2026-12-25").getTime();
        const interval = setInterval(() => {
            setTime(target - new Date().getTime());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const days = Math.floor(time / (1000 * 60 * 60 * 24));

    return <h2 className="text-center text-2xl">{days} Days Left</h2>;
}