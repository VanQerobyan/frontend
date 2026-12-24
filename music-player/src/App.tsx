import { MusicList } from "./Component/MusicList";
import { MusicPlayer } from "./Component/MusicPlayer";
import { MusicContextProvider } from "./Context/MusicContextProvider";

export default function App() {

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050507] px-4 py-10 text-white sm:px-6 lg:px-8">

      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.20),transparent_35%),radial-gradient(circle_at_0%_50%,rgba(236,72,153,0.15),transparent_30%),radial-gradient(circle_at_100%_60%,rgba(34,211,238,0.14),transparent_30%)]" />

      {/* Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:45px_45px]" />

      {/* Large animated glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[120px] animate-pulse [animation-duration:7s]" />

      <div className="pointer-events-none absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[120px] animate-pulse [animation-duration:8s] [animation-delay:1s]" />

      <div className="pointer-events-none absolute bottom-[-200px] left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-fuchsia-600/15 blur-[140px] animate-pulse [animation-duration:10s]" />


      {/* Floating music symbols - LEFT */}
      <div className="pointer-events-none absolute left-[4%] top-[15%] hidden text-5xl text-fuchsia-400/20 xl:block animate-bounce [animation-duration:5s]">
        ♪
      </div>

      <div className="pointer-events-none absolute left-[8%] top-[48%] hidden text-7xl text-purple-400/15 xl:block animate-bounce [animation-duration:7s] [animation-delay:1s]">
        ♫
      </div>

      <div className="pointer-events-none absolute left-[3%] bottom-[13%] hidden text-4xl text-cyan-400/20 xl:block animate-pulse [animation-duration:4s]">
        ♪
      </div>


      {/* Floating music symbols - RIGHT */}
      <div className="pointer-events-none absolute right-[5%] top-[20%] hidden text-6xl text-cyan-400/15 xl:block animate-bounce [animation-duration:6s]">
        ♫
      </div>

      <div className="pointer-events-none absolute right-[8%] top-[57%] hidden text-5xl text-pink-400/20 xl:block animate-bounce [animation-duration:8s] [animation-delay:2s]">
        ♪
      </div>

      <div className="pointer-events-none absolute right-[3%] bottom-[10%] hidden text-7xl text-violet-400/10 xl:block animate-pulse [animation-duration:5s]">
        ♫
      </div>


      {/* LEFT vinyl */}
      <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 xl:block">

        <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-zinc-800 via-black to-zinc-900 shadow-[0_0_70px_rgba(168,85,247,0.18)] animate-[spin_18s_linear_infinite]">

          <div className="absolute h-32 w-32 rounded-full border border-white/5" />
          <div className="absolute h-24 w-24 rounded-full border border-white/5" />
          <div className="absolute h-16 w-16 rounded-full border border-white/5" />

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-600 shadow-lg shadow-purple-500/30">

            <div className="h-3 w-3 rounded-full bg-black" />

          </div>

        </div>

      </div>


      {/* RIGHT vinyl */}
      <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 xl:block">

        <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-zinc-800 via-black to-zinc-900 shadow-[0_0_70px_rgba(34,211,238,0.14)] animate-[spin_22s_linear_infinite_reverse]">

          <div className="absolute h-32 w-32 rounded-full border border-white/5" />
          <div className="absolute h-24 w-24 rounded-full border border-white/5" />
          <div className="absolute h-16 w-16 rounded-full border border-white/5" />

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/30">

            <div className="h-3 w-3 rounded-full bg-black" />

          </div>

        </div>

      </div>


      {/* Decorative particles */}
      <div className="pointer-events-none absolute left-[20%] top-[20%] h-2 w-2 rounded-full bg-fuchsia-400 shadow-[0_0_20px_rgba(232,121,249,0.8)] animate-pulse" />

      <div className="pointer-events-none absolute right-[20%] top-[30%] h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] animate-pulse [animation-delay:1s]" />

      <div className="pointer-events-none absolute bottom-[20%] left-[25%] h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_20px_rgba(192,132,252,0.8)] animate-pulse [animation-delay:2s]" />

      <div className="pointer-events-none absolute bottom-[30%] right-[25%] h-1.5 w-1.5 rounded-full bg-pink-400 shadow-[0_0_20px_rgba(244,114,182,0.8)] animate-pulse [animation-delay:3s]" />


      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 text-center">

          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-5 py-2 backdrop-blur-xl">

            <span className="relative flex h-2.5 w-2.5">

              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />

            </span>

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-300">
              Music Experience
            </span>

          </div>


          <h1 className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl lg:text-6xl">

            Feel The Music

          </h1>


          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">

            Choose your track, enjoy the rhythm and let the atmosphere move with the music.

          </p>


          {/* Small equalizer */}
          <div className="mt-6 flex h-8 items-end justify-center gap-1.5">

            <div className="h-3 w-1 rounded-full bg-fuchsia-400 animate-pulse [animation-duration:700ms]" />

            <div className="h-6 w-1 rounded-full bg-purple-400 animate-pulse [animation-duration:900ms]" />

            <div className="h-4 w-1 rounded-full bg-cyan-400 animate-pulse [animation-duration:600ms]" />

            <div className="h-8 w-1 rounded-full bg-pink-400 animate-pulse [animation-duration:1100ms]" />

            <div className="h-5 w-1 rounded-full bg-violet-400 animate-pulse [animation-duration:800ms]" />

            <div className="h-7 w-1 rounded-full bg-cyan-300 animate-pulse [animation-duration:1000ms]" />

            <div className="h-3 w-1 rounded-full bg-fuchsia-300 animate-pulse [animation-duration:650ms]" />

          </div>

        </div>


        <MusicContextProvider>

          <div className="space-y-8">

            <MusicList />

            <MusicPlayer />

          </div>

        </MusicContextProvider>

      </div>


      {/* Bottom wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex h-24 items-end justify-center gap-1 opacity-20">

        {[
          8, 14, 20, 10, 28, 18, 35, 22, 45, 30,
          55, 38, 65, 45, 75, 50, 85, 55, 70, 48,
          60, 40, 52, 35, 45, 30, 38, 25, 30, 18,
          24, 12, 18
        ].map((height, index) => (

          <div
            key={index}
            style={{ height: `${height}px` }}
            className="w-1 rounded-t-full bg-gradient-to-t from-purple-600 via-fuchsia-400 to-cyan-300 animate-pulse"
          />

        ))}

      </div>

    </div>
  )
}