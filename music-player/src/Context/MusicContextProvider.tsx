import { useEffect, useState, type ReactNode } from "react"
import type { MusicType } from "./Types"
import axios from "axios"
import { MusicContext } from "./MusicContext"


export type ChildrenType = {
    children: ReactNode
}

export const MusicContextProvider = ({children}:ChildrenType) => {

    const [musics, setMusics] = useState<MusicType[]>([])
    const [currentMusic, setCurrentMusics] = useState<MusicType>()

    useEffect(() => {
        axios
        .get("http://localhost:3001/musics")
        .then(response => setMusics(response.data));
    }, [])

    const addMusicInMusicPlayer = (id: number) => {
        setCurrentMusics(musics.find(music => music.id === id));
    }


    return (
        <div className="relative z-10 w-full">
            <MusicContext.Provider value = {{
                musics, 
                addMusics:addMusicInMusicPlayer,
                currentMusic
                }}>
                {children}
            </MusicContext.Provider>

        </div>
    )
}