// import { NextResponse } from "next/server";
// import { getServerSession } from "next-auth";
// import { connectDB } from "@/lib/db";
// import { Booking } from "@/models/Booking";
// import { transporter } from "@/lib/mailer";

// export async function POST(req: Request) {
//   const { email, mobile, query, serviceType } = await req.json();

// if (!email || !mobile || !query || !serviceType) {
//   return NextResponse.json(
//     { error: "All fields are required" },
//     { status: 400 }
//   );
// }


//   const { mobile, query, serviceType } = await req.json();

//   if (!mobile || !query || !serviceType) {
//     return NextResponse.json(
//       { error: "All fields are required" },
//       { status: 400 }
//     );
//   }

//   await connectDB();

//   const booking = await Booking.create({
//     email: session.user.email,
//     mobile,
//     query,
//     serviceType,
//   });

//   // SEND EMAIL TO OWNER
//   await transporter.sendMail({
//     from: `"AquaPure Booking" <${process.env.OWNER_EMAIL}>`,
//     to: process.env.OWNER_EMAIL,
//     subject: "New Service Booking - AquaPure",
//     text: `
// New Booking Received

// Customer Email: ${booking.email}
// Mobile Number: ${booking.mobile}
// Service Type: ${booking.serviceType}
// Booking Query: ${booking.query}
// Time: ${booking.createdAt}
//     `,
//   });

//   return NextResponse.json({ success: true });
// }

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Booking } from "@/models/Booking";
import { transporter } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const { email, mobile, query, serviceType, timeSlot} = await req.json();

    if (!email || !mobile || !query || !serviceType) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    await connectDB();

    const booking = await Booking.create({
      email,
      mobile,
      query,
      serviceType,
    });

    await transporter.sendMail({
      from: `"AquaPure Booking" <${process.env.OWNER_EMAIL}>`,
      to: process.env.OWNER_EMAIL,
      subject: "New Service Booking - AquaPure",
      text: `
New Booking Received

Customer Email: ${booking.email}
Mobile Number: ${booking.mobile}
Service Type: ${booking.serviceType}
Booking Query: ${booking.query}
Time: ${booking.createdAt}
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("BOOKING API ERROR:", error);
    return NextResponse.json(
      { error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
