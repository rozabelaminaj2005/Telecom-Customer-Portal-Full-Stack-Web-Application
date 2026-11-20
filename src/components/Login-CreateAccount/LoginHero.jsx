import { Wifi } from "lucide-react";

function LoginHero() {
  return (
    <div className="bg-[oklch(65%_0.115_268)] text-indigo-950 p-10 font-serif flex flex-col gap-8">
      <div className="font-bold">
        <p className="text-4xl inline-block bg-linear-to-r from-indigo-950 via-indigo-50 to-amber-300 bg-clip-text text-transparent">
          ONE.
        </p>
      </div>
      <div className="flex flex-col gap-4 mt-auto">
        <p className="text-5xl text-center text-white">
          Your world, connected.
        </p>
        <p className="text-center text-3xl font-bold">
          Manage your plan, track usage, and pay bills, all from one place built
          for life in motion.
        </p>
      </div>

      <div className="flex flex-row items-center justify-center gap-10 mt-auto">
        <div className="flex flex-row gap-4">
          <div>
            <div className="flex flex-col items-center">
              <p className="text-3xl text-white font-bold"> 2m+</p>
              <p className="text-xl text-white">Active</p>
              <p className="text-xl text-white">users</p>
            </div>
          </div>
          <div className="w-px h-24 bg-white" />
        </div>

        <div className="flex flex-row gap-4">
          <div>
            <div className="flex flex-col">
              <p className="text-3xl text-white font-bold"> 24/7</p>
              <p className="text-xl text-white">Support</p>
            </div>
          </div>
          <div className="w-px h-24 bg-white" />
        </div>

        <div className="flex flex-row gap-4">
          <div>
            <div className="flex flex-col items-center">
              <p className="text-3xl text-white font-bold"> 4.8</p>
              <p className="text-xl text-white">App</p>
              <p className="text-xl text-white">rating</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-row gap-4 items-center mt-auto ">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-blue-400">
          <Wifi />
        </div>
        <div className="flex flex-col text-xl text-white">
          <p className="font-bold">Fast. Simple. Yours.</p>
          <p>All your services in one place.</p>
        </div>
      </div>
    </div>
  );
}

export default LoginHero;
