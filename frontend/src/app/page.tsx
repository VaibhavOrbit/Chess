'use client';
import { useRouter } from 'next/navigation';
import Image from "next/image";

export default function Home() {
  const router = useRouter(); 

  return (
    <main className="flex h-screen items-center justify-center ">
      <div className="flex w-full max-w-6xl items-center justify-between gap-20 px-6">
        {/* Left Section  */}
        <div className="flex justify-center">
          <Image
            src="/chess.png"
            alt="Chess board"
            width={600}
            height={600}
            className="rounded-full shadow-lg"
            priority
          />
        </div>


          {/* Right Section  */}
        <div className="max-w-md text-center ">
          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Play Chess
          </h1>
          <p className="mt-4 text-3xl text-gray-300">
            Improve your game. Have fun!
          </p>
          <div className="mt-20"
            onClick={()=> 
              router.push("/v1/game")
              
            }>

                 <span className="bg-white space-y-30  p-5 rounded-2xl text-2xl font-bold hover:bg-gray-100">
            Play Now
          </span>

          </div>
             </div>
      

      </div>
    </main>
  );
}
