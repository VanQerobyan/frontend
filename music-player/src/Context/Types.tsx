export type MusicType = {
    id: number;
    title: string;
    artist: string;
    duration: number;
    image: string;
    audio: string;
};


export type MusicContextType = {
    musics: MusicType[],
    addMusics: (id: number) => void,
    currentMusic:MusicType | undefined
}