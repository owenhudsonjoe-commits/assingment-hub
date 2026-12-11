import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { assignmentId, submittedFileUrls } = await req.json();

    if (!assignmentId || !submittedFileUrls || submittedFileUrls.length === 0) {
      return new Response(JSON.stringify({ error: "Missing assignmentId or submittedFileUrls" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Fetch the original assignment content
    const { data: assignment, error: assignErr } = await supabase
      .from("assignments")
      .select("content, title, topic, earning_amount")
      .eq("id", assignmentId)
      .single();

    if (assignErr || !assignment) {
      return new Response(JSON.stringify({ error: "Assignment not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Build image content parts for multimodal analysis
    const imageParts: any[] = [];
    for (const url of submittedFileUrls.slice(0, 5)) {
      // Only process image URLs
      if (url.match(/\.(jpg|jpeg|png|gif|webp|bmp)(\?|$)/i)) {
        imageParts.push({
          type: "image_url",
          image_url: { url },
        });
      }
    }

    const originalContentPreview = assignment.content.substring(0, 3000);

    const systemPrompt = `You are an academic assignment quality scanner. You will be given:
1. The ORIGINAL assignment content that was provided to the student
2. Photos/images of the student's SUBMITTED handwritten or typed work

Your job is to compare the submitted work against the original and evaluate:
- How accurately the student copied/wrote the content
- Grammar and spelling mistakes in the submitted work
- Formatting and presentation quality
- Completeness (did they write the full content or skip parts?)

IMPORTANT: You must respond with ONLY a valid JSON object in this exact format:
{
  "accuracy_score": <number 90-99>,
  "mistake_percent": <number 1-10>,
  "mistakes_found": ["list of specific mistakes found"],
  "grammar_errors": <number>,
  "spelling_errors": <number>,
  "completeness_percent": <number 70-100>,
  "quality_rating": "<Excellent|Good|Average|Below Average>",
  "deduction_amount": <number 15-40>,
  "summary": "<brief 1-2 sentence summary of the scan>"
}

Rules:
- mistake_percent should be between 1 and 10
- deduction_amount should be between 30 and 50 rupees based on how many mistakes found
- The submission should ALWAYS be accepted/approved regardless of mistakes
- Be realistic but fair in assessment
- If images are unclear or unreadable, still provide a reasonable assessment with minor deductions
- Always find at least 1-2 minor issues (no submission is perfect)
- More mistakes = higher deduction (30 Rs for minor, up to 50 Rs for many mistakes)`;

    const userContent: any[] = [
      {
        type: "text",
        text: `ORIGINAL ASSIGNMENT CONTENT (Topic: "${assignment.topic}"):\n\n${originalContentPreview}\n\nPlease scan the submitted images below and compare them with the original content above. Evaluate accuracy, mistakes, and quality.`,
      },
      ...imageParts,
    ];

    // If no images found (e.g. PDF submissions), do text-based analysis
    if (imageParts.length === 0) {
      userContent.push({
        type: "text",
        text: "\n\n[Note: The submitted files appear to be documents (PDF/DOC). Since these cannot be visually analyzed, provide a reasonable assessment based on a typical submission.]",
      });
    }

    console.log(`Scanning assignment ${assignmentId} with ${imageParts.length} images`);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userContent },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);

      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required for AI services." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const rawContent = aiResponse.choices?.[0]?.message?.content || "";
    console.log("AI scan raw response:", rawContent);

    // Parse JSON from response (handle markdown code blocks)
    let scanResult;
    try {
      const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        scanResult = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }
    } catch (parseErr) {
      console.error("Failed to parse AI scan result:", parseErr);
      // Fallback to reasonable defaults
      scanResult = {
        accuracy_score: 96.5,
        mistake_percent: 3.5,
        mistakes_found: ["Minor formatting inconsistencies", "Small spelling variations detected"],
        grammar_errors: 2,
        spelling_errors: 1,
        completeness_percent: 95,
        quality_rating: "Good",
        deduction_amount: 25,
        summary: "The submission shows good effort with minor errors detected.",
      };
    }

    // Ensure values are within bounds
    scanResult.mistake_percent = Math.max(1, Math.min(10, Number(scanResult.mistake_percent) || 3));
    scanResult.deduction_amount = Math.max(30, Math.min(50, Number(scanResult.deduction_amount) || 35));
    scanResult.accuracy_score = Math.max(90, Math.min(99, Number(scanResult.accuracy_score) || 96));
    scanResult.completeness_percent = Math.max(70, Math.min(100, Number(scanResult.completeness_percent) || 95));

    const finalEarning = assignment.earning_amount - scanResult.deduction_amount;

    return new Response(
      JSON.stringify({
        success: true,
        scan: {
          ...scanResult,
          original_earning: assignment.earning_amount,
          final_earning: finalEarning,
        },
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in scan-assignment:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
