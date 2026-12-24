import { useContext } from "react";
import type { MusicType } from "../Context/Types"
import { MusicContext } from "../Context/MusicContext";

export type MusicItemType = {
    music: MusicType;
}

export const MusicPlayListItem = ({music}: MusicItemType) => {

    const context = useContext(MusicContext);

    if (!context) throw new Error("Out of provider...");

    const {addMusics} = context;

    return (

        <tr className="group relative bg-transparent transition-all duration-500 hover:bg-gradient-to-r hover:from-fuchsia-950/30 hover:via-purple-950/20 hover:to-cyan-950/20">

            <td className="px-5 py-4">

                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-xs font-bold text-zinc-500 transition-all duration-300 group-hover:border-purple-400/30 group-hover:bg-purple-500/10 group-hover:text-purple-300">
                    {music.id}
                </div>

            </td>


            <td className="px-5 py-4">

                <div className="font-semibold text-zinc-200 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                    {music.title}
                </div>

            </td>


            <td className="px-5 py-4">

                <span className="text-sm text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300">
                    {music.artist}
                </span>

            </td>


            <td className="px-5 py-4">

                <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-500 transition-all duration-300 group-hover:border-cyan-400/20 group-hover:text-cyan-300">
                    {Math.floor(music.duration/100)} : {}
                </span>

            </td>


            <td className="px-5 py-4">

                <div className="relative h-14 w-14">

                    <div className="absolute inset-0 rounded-xl bg-purple-500/20 blur-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <img
                        className="relative h-14 w-14 rounded-xl border border-white/10 object-cover shadow-xl transition-all duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:border-purple-400/30"
                        src={music.image}
                    />

                </div>

            </td>


            <td className="px-5 py-4">

                <audio
                    className="h-10 w-56 opacity-70 transition-all duration-300 hover:scale-[1.02] hover:opacity-100"
                    src={music.audio}
                    controls
                />

            </td>


            <td className="px-5 py-4">

                <button
                    className="group/button relative overflow-hidden rounded-xl border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-semibold text-purple-200 shadow-lg shadow-purple-950/20 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-purple-400/40 hover:bg-purple-500 hover:text-white hover:shadow-purple-500/20 active:translate-y-0 active:scale-95"
                    onClick={() => addMusics(music.id)}
                >

                    <span className="relative z-10 flex items-center gap-2">

                        <span className="text-base transition-transform duration-300 group-hover/button:scale-125">
                            ▶
                        </span>

                        Add Music

                    </span>

                </button>

            </td>

        </tr>

    )
}