
"use client";

import { useRouter } from "next/navigation";


export default function Home() {
  const router = useRouter();
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold">Welcome to the Authentication System</h1>

        </div>
            
            <div className="flex flex-col items-center mt-8">
            <p className="mt-4">Please sign in to continue.</p>
            
            <button
              onClick={() => router.push("/Register")}
              className="mt-6 rounded-md bg-blue-500 hover:bg-blue-900 px-4 py-2 text-white"
            >
              Sign Up
            </button>
            </div>
    </main>
  );
}