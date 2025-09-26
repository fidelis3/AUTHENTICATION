import { NextRequest, NextResponse } from "next/server";
import User from "@/model/Users";
import { connectDB } from "@/lib/db";


export async function POST(req: NextRequest) {
	try {
		await connectDB();
		const { name, email, password } = await req.json();

		
		if (!name || !email || !password) {
			return NextResponse.json({ message: "All fields are required." }, { status: 400 });
		}

	
		const existingUser = await User.findOne({ email: email.toLowerCase() });
		if (existingUser) {
			return NextResponse.json({ message: "Email is already registered." }, { status: 409 });
		}

		
		const user = new User({
			name: name.trim(),
			email: email.trim().toLowerCase(),
			password,
		});
		await user.save();

	
		const userObj = user.toObject();
		delete userObj.password;

		return NextResponse.json({
			message: "Registration successful!",
			user: userObj,
		}, { status: 201 });
	} catch (error) {
		console.error("Registration error:", error);
		return NextResponse.json({ message: "Registration failed.", error: error instanceof Error ? error.message : String(error) }, { status: 500 });
	}
}
