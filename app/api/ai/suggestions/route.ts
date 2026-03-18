import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { task, action } = await request.json();

    // If Anthropic key is available, use real AI
    if (process.env.ANTHROPIC_API_KEY) {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": process.env.ANTHROPIC_API_KEY!,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-opus-4-6",
          max_tokens: 1024,
          messages: [
            {
              role: "user",
              content: action === "breakdown"
                ? `Break down this task into 4-6 actionable subtasks. Task: "${task}". Return as a JSON array of strings.`
                : `Suggest the best time and approach for completing this task: "${task}". Be concise and practical.`,
            },
          ],
        }),
      });

      const data = await response.json();
      return NextResponse.json({
        result: data.content[0].text,
        model: "claude-opus-4-6",
      });
    }

    // Mock response fallback
    const mockResponses = {
      breakdown: [
        `Research requirements for ${task}`,
        "Create initial outline or design",
        "Implement core functionality",
        "Test and iterate on feedback",
        "Review and finalize",
        "Deploy or hand off",
      ],
      schedule: `Based on typical productivity patterns, I recommend:\n\n• **Best time**: Morning (9-11 AM) when focus is highest\n• **Duration**: Break into 2x 45-minute focus sessions\n• **Prep**: Review context the evening before\n• **After**: Do a quick review 24 hours later`,
      default: "I'd recommend focusing on this task during your peak productivity hours and breaking it into smaller milestones to track progress.",
    };

    return NextResponse.json({
      result: action === "breakdown"
        ? JSON.stringify(mockResponses.breakdown)
        : (mockResponses[action as keyof typeof mockResponses] || mockResponses.default),
      model: "mock",
    });
  } catch (error) {
    console.error("AI API error:", error);
    return NextResponse.json({ error: "AI service unavailable" }, { status: 500 });
  }
}
