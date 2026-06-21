import { NextResponse } from "next/server";

export async function GET() {
  try {
    // MOCK: In a real app, this would fetch from PostgreSQL using Prisma/Drizzle
    
    // Simulate DB fetch delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const mockHistory = [
      { id: 1, text: "Welcome to the new VoiceClone AI...", lang: "English", duration: "0:12", date: "Today, 10:42 AM", audioUrl: "#" },
      { id: 2, text: "Bienvenido a la nueva plataforma...", lang: "Spanish", duration: "0:14", date: "Yesterday, 3:15 PM", audioUrl: "#" },
      { id: 3, text: "Our quarterly earnings have exceeded...", lang: "English", duration: "1:45", date: "Oct 28, 2023", audioUrl: "#" },
    ];

    return NextResponse.json({
      success: true,
      data: mockHistory
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
