import React, { useState } from "react";

export default function DarkMode() {
    const [dark, setDark] = useState(false);

    return (
        <button
            onClick={() => {
                document.documentElement.classList.toggle("dark");
                setDark(!dark);
            }}
            className="fixed top-5 right-5"
        >
            🌙
        </button>
    );
}