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
    const { depositId, planId, userId, pageCount } = await req.json();
    
    if (!planId || !userId || !pageCount) {
      return new Response(JSON.stringify({ error: "Missing required fields: planId, userId, pageCount" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    
    console.log("Generating assignment for:", { depositId, planId, userId, pageCount });

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Academic essay topics
    const topics = [
      "The Impact of Climate Change on Global Agriculture",
      "Artificial Intelligence in Healthcare: Benefits and Challenges",
      "The Role of Social Media in Modern Democracy",
      "Sustainable Energy Solutions for Developing Countries",
      "Mental Health Awareness in Educational Institutions",
      "The Evolution of E-Commerce in Pakistan",
      "Women Empowerment and Economic Development",
      "Digital Literacy in the 21st Century",
      "The Future of Remote Work and Its Impact on Society",
      "Cybersecurity Threats and Prevention Strategies",
      "The Importance of Financial Education for Youth",
      "Cultural Heritage Preservation in Modern Times",
      "The Role of Technology in Education Reform",
      "Environmental Conservation and Urban Development",
      "Healthcare System Improvements in Developing Nations"
    ];

    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    const wordsPerPage = 300;
    const totalWords = pageCount * wordsPerPage;

    // Generate academic essay using Lovable AI
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are an academic essay writer. Write a well-structured academic essay with proper introduction, body paragraphs, and conclusion. The essay should be approximately ${totalWords} words (${pageCount} pages). Use formal academic language, cite relevant examples, and maintain a logical flow of ideas. Do not include any meta-commentary about the essay itself.`
          },
          {
            role: "user",
            content: `Write a comprehensive academic essay on the topic: "${randomTopic}". 
            
            Requirements:
            - Length: approximately ${totalWords} words (${pageCount} pages)
            - Include a clear thesis statement
            - Have at least ${Math.max(3, pageCount)} body paragraphs
            - Include relevant examples and evidence
            - End with a strong conclusion
            - Use proper academic formatting`
          }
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
    const essayContent = aiResponse.choices?.[0]?.message?.content || "Essay content could not be generated.";

    // Calculate earning (random within plan range)
    const { data: plan } = await supabase
      .from("plans")
      .select("daily_earning_min, daily_earning_max")
      .eq("id", planId)
      .single();

    const earningMin = Number(plan?.daily_earning_min) || 350;
    const earningMax = Number(plan?.daily_earning_max) || 700;
    const earningAmount = Math.floor(Math.random() * (earningMax - earningMin + 1)) + earningMin;

    // Create the assignment
    const deadline = new Date();
    deadline.setHours(deadline.getHours() + 24);

    const { data: assignment, error: assignmentError } = await supabase
      .from("assignments")
      .insert({
        user_id: userId,
        deposit_id: depositId || null,
        plan_id: planId,
        title: `Academic Essay: ${randomTopic}`,
        topic: randomTopic,
        content: essayContent,
        page_count: pageCount,
        earning_amount: earningAmount,
        deadline: deadline.toISOString(),
      })
      .select()
      .single();

    if (assignmentError) {
      console.error("Error creating assignment:", assignmentError);
      throw assignmentError;
    }

    // Update deposit status to approved (only if depositId provided)
    if (depositId) {
      await supabase
        .from("deposits")
        .update({ status: "approved" })
        .eq("id", depositId);
    }

    console.log("Assignment created successfully:", assignment.id);

    return new Response(
      JSON.stringify({ success: true, assignment }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in generate-assignment:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
