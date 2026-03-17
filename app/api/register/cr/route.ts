import { NextResponse } from "next/server";
import { createCrRegistration } from "@/lib/firebase/queries";
import { CrRegistrationInput, getCrRepresentatives, validateCrRegistration } from "@/lib/registration";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as CrRegistrationInput;
    const validation = validateCrRegistration(payload);

    if (!validation.success || !validation.data) {
      return NextResponse.json(
        {
          success: false,
          message: "Each college must submit exactly two complete CR profiles.",
          errors: validation.errors,
        },
        { status: 400 },
      );
    }

    const pairId = crypto.randomUUID();
    const representatives = getCrRepresentatives(validation.data, pairId);
    await Promise.all(representatives.map((representative) => createCrRegistration(representative)));

    return NextResponse.json({
      success: true,
      message: "Both CR registrations were submitted successfully.",
      id: pairId,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to submit CR registrations.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}