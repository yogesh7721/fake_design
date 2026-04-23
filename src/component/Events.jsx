const events = ["Haldi", "Mehendi", "Wedding", "Reception"];

export default function Events() {
    return (
        <div className="p-10 grid md:grid-cols-4 gap-6">
            {events.map((e) => (
                <div
                    key={e}
                    className="bg-white/10 backdrop-blur p-6 rounded-xl text-center hover:scale-105 transition"
                >
                    {e}
                </div>
            ))}
        </div>
    );
}