export default function Location() {
    return (
        <div className="p-10 text-center">
            <h2 className="text-3xl mb-4">Venue</h2>

            <iframe
                src="https://maps.google.com/maps?q=aurangabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-64 rounded-xl"
            />

            {/* VIDEO BELOW LOCATION */}
            <div className="mt-8">
                <video
                    controls
                    className="rounded-xl shadow-lg mx-auto"
                    src="/wedding.mp4"
                />
            </div>
        </div>
    );
}