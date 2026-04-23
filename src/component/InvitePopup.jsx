import React from "react";
import { motion } from "framer-motion";

export default function InvitePopup({ open, setOpen }) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-white p-10 rounded-xl text-center"
            >
                <h1 className="text-3xl font-elegant mb-4">
                    Nitin ❤️ Babita
                </h1>
                <button
                    onClick={() => setOpen(false)}
                    className="bg-primary text-white px-6 py-2 rounded"
                >
                    Open Invitation
                </button>
            </motion.div>
        </div>
    );
}