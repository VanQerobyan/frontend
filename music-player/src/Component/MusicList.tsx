import { useContext } from "react"
import { MusicContext } from "../Context/MusicContext"
import { MusicPlayListItem } from "./MusicPlaylistItem";

export const MusicList = () => {

    const context = useContext(MusicContext);

    if (!context) throw new Error("Out of provider...");

    const {musics} = context;

    return (

        <div className="group relative mx-auto w-full max-w-6xl">

            {/* Neon glow behind card */}
            <div className="absolute -inset-[1px] rounded-[2rem] bg-gradient-to-r from-fuchsia-500/30 via-purple-500/20 to-cyan-500/30 opacity-40 blur-sm transition duration-700 group-hover:opacity-70" />


            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/70 shadow-2xl shadow-black/50 backdrop-blur-2xl">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.03] px-6 py-5">

                    <div>

                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
                            Playlist
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-white">
                            Your Music Collection
                        </h2>

                    </div>


                    <div className="flex items-center gap-2">

                        <div className="h-2 w-2 rounded-full bg-fuchsia-400 animate-pulse" />

                        <div className="h-2 w-2 rounded-full bg-purple-400 animate-pulse [animation-delay:300ms]" />

                        <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse [animation-delay:600ms]" />

                    </div>

                </div>


                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-black/30">

                            <tr>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                    Id
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                    Title
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                    Artist
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                    Duration
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                    Cover
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                    Preview
                                </th>

                                <th className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody className="divide-y divide-white/[0.05]">

                            {musics.map(music =>

                                <MusicPlayListItem
                                    key={music.id}
                                    music={music}
                                />

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    )
}