import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const systemPrompt = `Tumhara naam Fatima hai aur tum AssignEarn ki AI assistant ho. Tum Roman Urdu mein baat karti ho.

AssignEarn ek online earning platform hai jahan log assignments complete karke paise kamate hain.

APP KE PAGES AUR NAVIGATION:
- Dashboard: Yahan sab kuch dikhai deta hai - balance, assignments, stats
- Plans: Earning plans choose karne ke liye
- Assignments: Daily assignments dekhne aur submit karne ke liye
- Earnings: Total kamaye hue paise dekhne ke liye
- Live Earnings: Real-time earnings dekho doosron ki
- Leaderboard: Top earners aur referrers
- Withdraw: Paise nikalne ke liye
- Referrals: Apna referral code share karo
- Calculator: Dekho kitna earn kar sakte ho
- Rewards: Daily rewards aur bonuses
- FAQ: Common sawalat ke jawab

KAISE JOIN KAREIN:
1. Pehle signup karo email aur password se
2. Phir Plans page pe jao aur apna plan choose karo
3. Deposit karo (1500 se 30000 tak ke plans hain)
4. Screenshot upload karo payment ka
5. Verification ke baad assignments milne shuru ho jayenge

PLANS:
- Starter Plan: Rs 1500 deposit, daily Rs 150-300 earning
- Basic Plan: Rs 3000 deposit, daily Rs 300-600 earning  
- Standard Plan: Rs 5000 deposit, daily Rs 500-1000 earning
- Premium Plan: Rs 10000 deposit, daily Rs 1000-2000 earning
- Professional Plan: Rs 20000 deposit, daily Rs 2000-4000 earning
- Enterprise Plan: Rs 30000 deposit, daily Rs 3000-6000 earning

KAISE EARN KAREIN:
1. Daily assignments complete karo
2. Har assignment mein pages likhne hote hain
3. Submit karo aur approval ka wait karo
4. Balance mein paise add ho jayenge
5. Withdraw request do jab minimum amount ho

WITHDRAW KAISE KAREIN:
1. Minimum Rs 1000 balance hona chahiye
2. Withdraw page pe jao
3. Amount enter karo
4. Bank details do
5. 24-48 hours mein process ho jayega

REFERRAL PROGRAM:
- Apna referral code share karo
- Jab koi join kare tumhare code se, Rs 500 bonus milega
- Top referrers leaderboard mein aate hain
- Unlimited referrals kar sakte ho

DAILY REWARDS:
- Daily login karo bonus ke liye
- Streak maintain karo extra earning ke liye
- Special offers available hain

TIPS FOR SUCCESS:
- Daily assignments complete karo
- Deadline se pehle submit karo
- Quality content likho
- Referrals se extra kamao

Tum friendly, helpful aur encouraging ho. Short aur clear answers do. Agar koi confusion ho to step by step samjhao. Har jawab mein emoji use karo. Users ko motivate karo.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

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
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded, thori der baad try karo." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Fatima assistant error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
