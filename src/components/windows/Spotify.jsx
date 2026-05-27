import React from "react";
import MacWindow from "./Macwindow";
import "./spotify.scss"

const Spotify = ({ windowName, setWindowsState })=>{
    return(
        <MacWindow width="25vw" height="30vw" windowName='Spotify' setWindowsState={setWindowsState}>
            <div className="spotify-window">
              <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/playlist/37i9dQZF1EQqedj0y9Uwvu?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
        </MacWindow>
    )
}

export default Spotify