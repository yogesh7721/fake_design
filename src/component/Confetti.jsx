import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function Confetti() {
    useEffect(() => {
        confetti({
            particleCount: 200,
            spread: 120,
        });
    }, []);

    return null;
}