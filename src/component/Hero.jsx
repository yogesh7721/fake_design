import { motion } from "framer-motion";

export default function Hero() {
    return (
        <div className="h-screen bg-[url('/bg.jpg')] bg-cover bg-center flex items-center justify-center">
            <div className="bg-black/50 p-10 rounded-xl text-center">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-5xl text-white font-elegant"
                >
                    Nitin ❤️ Babita
                </motion.h1>

                <p className="text-white mt-4 text-xl">
                    25 December 2026
                </p>
            </div>
        </div>
    );
}