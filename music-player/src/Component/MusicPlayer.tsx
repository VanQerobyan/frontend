import { useContext } from "react"
import { MusicContext } from "../Context/MusicContext"

export const MusicPlayer = () => {

    const context = useContext(MusicContext);

    if (!context) throw new Error("Out of provider...");

    const {currentMusic} = context;


    return (

        <div className="group relative mx-auto w-full max-w-5xl">

            {/* Glow behind player */}
            <div className="absolute -inset-[2px] rounded-[2.5rem] bg-gradient-to-r from-fuchsia-600/40 via-purple-500/20 to-cyan-500/40 opacity-50 blur-md transition-all duration-700 group-hover:opacity-80 group-hover:blur-lg" />


            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-black/60 p-6 shadow-2xl shadow-black/60 backdrop-blur-2xl sm:p-8">

                {/* Background glow inside player */}
                <div className="pointer-events-none absolute -left-20 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full bg-fuchsia-600/15 blur-[80px]" />

                <div className="pointer-events-none absolute -right-20 top-1/2 h-52 w-52 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[80px]" />


                <div className="relative z-10 flex flex-col items-center gap-7 lg:flex-row">


                    {/* Vinyl + cover */}
                    <div className="relative flex shrink-0 items-center justify-center">

                        <div className="absolute h-32 w-32 rounded-full bg-purple-500/20 blur-2xl animate-pulse" />

                        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-zinc-700 via-black to-zinc-900 shadow-2xl animate-[spin_14s_linear_infinite]">

                            <div className="absolute h-24 w-24 rounded-full border border-white/[0.05]" />

                            <div className="absolute h-20 w-20 rounded-full border border-white/[0.05]" />

                            <img
                                src={currentMusic?.image}
                                className="relative h-16 w-16 rounded-full border-2 border-purple-400/30 object-cover shadow-lg"
                            />

                            <div className="absolute h-3 w-3 rounded-full bg-black ring-2 ring-white/20" />

                        </div>

                    </div>


                    {/* Song info */}
                    <div className="min-w-0 flex-1 text-center lg:text-left">

                        <div className="mb-2 flex items-center justify-center gap-2 lg:justify-start">

                            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />

                            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-green-400">
                                Now Playing
                            </span>

                        </div>


                        <h3 className="truncate bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-2xl font-black text-transparent">
                            {currentMusic?.title}
                        </h3>


                        <p className="mt-1 text-sm font-medium text-zinc-500">
                            {currentMusic?.artist}
                        </p>


                        <div className="mt-3 inline-flex rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-1 text-xs text-zinc-500">
                            {currentMusic?.duration}
                        </div>

                    </div>


                    {/* Animated equalizer */}
                    <div className="hidden h-12 items-end gap-1.5 md:flex">

                        <div className="h-4 w-1.5 rounded-full bg-fuchsia-400 animate-pulse [animation-duration:600ms]" />

                        <div className="h-9 w-1.5 rounded-full bg-purple-400 animate-pulse [animation-duration:800ms]" />

                        <div className="h-6 w-1.5 rounded-full bg-cyan-400 animate-pulse [animation-duration:500ms]" />

                        <div className="h-11 w-1.5 rounded-full bg-pink-400 animate-pulse [animation-duration:1000ms]" />

                        <div className="h-7 w-1.5 rounded-full bg-violet-400 animate-pulse [animation-duration:700ms]" />

                        <div className="h-10 w-1.5 rounded-full bg-cyan-300 animate-pulse [animation-duration:900ms]" />

                    </div>


                    {/* Audio */}
                    <div className="flex w-full max-w-md flex-col items-center gap-4 sm:flex-row">

                        <audio
                            src={currentMusic?.audio}
                            controls
                            className="h-11 w-full opacity-90 transition-all duration-300 hover:scale-[1.02] hover:opacity-100"
                        >
                        </audio>


                        <button className="relative overflow-hidden rounded-xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-900/40 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-purple-600/30 active:translate-y-0 active:scale-95">

                            <span className="relative z-10">
                                Puase
                            </span>

                        </button>

                    </div>

                </div>


                {/* Player bottom equalizer line */}
                <div className="mt-7 flex h-5 items-end justify-center gap-1 opacity-50">

                    <div className="h-2 w-1 rounded-full bg-fuchsia-500 animate-pulse" />
                    <div className="h-4 w-1 rounded-full bg-purple-500 animate-pulse [animation-delay:100ms]" />
                    <div className="h-3 w-1 rounded-full bg-cyan-400 animate-pulse [animation-delay:200ms]" />
                    <div className="h-5 w-1 rounded-full bg-pink-500 animate-pulse [animation-delay:300ms]" />
                    <div className="h-2 w-1 rounded-full bg-purple-400 animate-pulse [animation-delay:400ms]" />
                    <div className="h-4 w-1 rounded-full bg-cyan-400 animate-pulse [animation-delay:500ms]" />
                    <div className="h-3 w-1 rounded-full bg-fuchsia-400 animate-pulse [animation-delay:600ms]" />
                    <div className="h-5 w-1 rounded-full bg-violet-400 animate-pulse [animation-delay:700ms]" />
                    <div className="h-3 w-1 rounded-full bg-cyan-300 animate-pulse [animation-delay:800ms]" />
                    <div className="h-4 w-1 rounded-full bg-pink-400 animate-pulse [animation-delay:900ms]" />

                </div>

            </div>

        </div>

    )
}