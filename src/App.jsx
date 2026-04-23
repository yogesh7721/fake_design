// import Hero from "./components/Hero";
// import Events from "./components/Events";
// import Gallery from "./components/Gallery";
// import Location from "./components/Location";
// import MusicPlayer from "./components/MusicPlayer";
// import InvitePopup from "./components/InvitePopup";
// import Confetti from "./components/Confetti";
// import Countdown from "./components/Countdown";
// import DarkMode from "./components/DarkMode";
import React from "react";
import { useState } from "react";
import Confetti from "./component/Confetti";
import DarkMode from "./component/DarkMode";
import MusicPlayer from "./component/MusicPlayer";
import Hero from "./component/Hero";
import Countdown from "./component/Countdown";
import Events from "./component/Events";
import Gallery from "./component/Gallery";
import Location from "./component/Location";
import InvitePopup from "./component/InvitePopup";

function App() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <InvitePopup open={open} setOpen={setOpen} />
      {!open && (
        <>
          <Confetti />
          <DarkMode />
          <MusicPlayer />
          <Hero />
          <Countdown />
          <Events />
          <Gallery />
          <Location />
        </>
      )}
    </>
  );
}

export default App;