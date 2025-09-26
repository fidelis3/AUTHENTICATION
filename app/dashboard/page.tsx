"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
// import { signOut } from "next-auth/react"; // Uncomment if using NextAuth

export default function Dashboard() {
	const router = useRouter();
	const [user, setUser] = useState<{ name: string } | null>(null); // Replace with actual user data if available

	// Example sign out handler
	const handleSignOut = async () => {
		// If using NextAuth:
		// await signOut();
		router.push("/Login");
	};

	return (
		<div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-md w-full space-y-8 text-center">
				<h1 className="text-4xl font-bold text-gray-900 mb-4">Dashboard</h1>
				<p className="text-lg text-gray-700 mb-8">
					Welcome{user ? `, ${user.name}` : "!"} You are signed in.
				</p>
				<button
					onClick={handleSignOut}
					className="mt-6 rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
				>
					Sign Out
				</button>
			</div>
		</div>
	);
}
