import { NextResponse } from "next/server";
import { events } from "@/lib/data";
import { createTeamRegistration } from "@/lib/firebase/queries";
import { TeamRegistrationInput, validateTeamRegistration } from "@/lib/registration";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as TeamRegistrationInput;
    const validation = validateTeamRegistration(payload);
    const validatedData = validation.data;

    if (!validation.success || !validatedData) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fix the highlighted fields.",
          errors: validation.errors,
        },
        { status: 400 },
      );
    }

    const event = events.find((item) => item.slug === validatedData.eventSlug);

    if (!event) {
      return NextResponse.json(
        {
          success: false,
          message: "Select a valid event before submitting.",
          errors: { eventSlug: "Select a valid event." },
        },
        { status: 400 },
      );
    }

    const id = await createTeamRegistration(validatedData, event.name);

    return NextResponse.json({
      success: true,
      message: "Team registration submitted successfully.",
      id,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to submit team registration.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

