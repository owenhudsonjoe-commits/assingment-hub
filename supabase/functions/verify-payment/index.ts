import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const RECEIVER_NAME = "imtiyazan saim";
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY')!;

interface VerificationRequest {
  depositId: string;
  screenshotUrl: string;
  expectedAmount: number;
  userId: string;
  screenshotHash: string;
}

interface OCRResult {
  extractedText: string;
  receiverName: string | null;
  amount: number | null;
  transactionId: string | null;
}

// Extract text from image using Lovable AI Vision
async function extractTextFromImage(imageUrl: string): Promise<string> {
  console.log("Extracting text from image:", imageUrl);
  
  const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${LOVABLE_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'google/gemini-3-flash-preview',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: `Extract ALL text visible in this payment screenshot. Include every detail like names, amounts, transaction IDs, dates, account numbers, and any other text. Return ONLY the extracted text, nothing else. Be very thorough and accurate.`
            },
            {
              type: 'image_url',
              image_url: { url: imageUrl }
            }
          ]
        }
      ],
      max_tokens: 2000,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    console.error("Lovable AI API error:", error);
    throw new Error(`Failed to extract text from image: ${error}`);
  }

  const data = await response.json();
  const extractedText = data.choices?.[0]?.message?.content || '';
  console.log("Extracted text:", extractedText);
  return extractedText;
}

// Parse OCR text to find relevant payment details
function parseOCRText(text: string, expectedAmount: number): OCRResult {
  const normalizedText = text.toLowerCase().replace(/\s+/g, ' ');
  
  // Check for receiver name with multiple spelling variations
  let receiverName: string | null = null;
  const nameVariations = [
    // Exact matches
    "imtiyazan saim", "imtiyaz saim", "imtiaz saim", "imtiyaaz saim",
    "imtiyazaan saim", "imtiyzan saim", "imtyazan saim", "imtiazan saim",
    // With middle name or initials
    "imtiyazan s", "imtiyaz s", "imtiaz s",
    // Common typos and OCR errors
    "imtiyazan salm", "imtiyaz salm", "imtiaz salm", // l instead of i
    "imtiyazan sain", "imtiyaz sain", "imtiaz sain", // n instead of m
    "lmtiyazan saim", "lmtiyaz saim", "lmtiaz saim", // l instead of I
    "imtlyazan saim", "imtlyaz saim", // l instead of i
    "1mtiyazan saim", "1mtiyaz saim", // 1 instead of I
    // Partial matches (first name only)
    "imtiyazan", "imtiyaz", "imtiaz", "imtiyaaz", "imtiyazaan",
    // Account holder variations
    "a/c imtiyaz", "a/c imtiaz", "account imtiyaz",
    // Urdu transliterations
    "امتیازان سیم", "امتیاز", // Urdu script if present
  ];
  
  for (const variation of nameVariations) {
    if (normalizedText.includes(variation)) {
      receiverName = "Imtiyazan Saim";
      break;
    }
  }
  
  // Also check if both parts appear separately (OCR might split them)
  if (!receiverName) {
    const hasImtiyaz = /imti?y?a?z/i.test(normalizedText);
    const hasSaim = /sa[il]?m/i.test(normalizedText);
    if (hasImtiyaz && hasSaim) {
      receiverName = "Imtiyazan Saim";
    }
  }
  
  // Extract amount - comprehensive Pakistani bank patterns
  let amount: number | null = null;
  const amountPatterns = [
    // Standard formats: Rs. 1000.00, PKR 1,000.00, etc.
    /(?:rs\.?|pkr\.?|rupees?|₨)\s*[,.]?\s*(\d[\d,]*(?:\.\d{1,2})?)/gi,
    /(\d[\d,]*(?:\.\d{1,2})?)\s*(?:rs\.?|pkr\.?|rupees?|₨)/gi,
    // Labeled amounts (common in bank receipts)
    /(?:amount|paid|transferred|sent|debit|credit|total)[:\s]+(?:rs\.?|pkr\.?|₨)?\s*(\d[\d,]*(?:\.\d{1,2})?)/gi,
    /(?:رقم|مبلغ)[:\s]*(\d[\d,]*(?:\.\d{1,2})?)/gi, // Urdu labels
    // JazzCash/EasyPaisa specific
    /(?:you\s+(?:have\s+)?(?:sent|paid|transferred))[:\s]*(?:rs\.?|pkr\.?)?\s*(\d[\d,]*(?:\.\d{1,2})?)/gi,
    // Bank transfer formats
    /(?:transfer\s*amount|txn\s*amount|transaction\s*amount)[:\s]*(?:rs\.?|pkr\.?)?\s*(\d[\d,]*(?:\.\d{1,2})?)/gi,
    // Plain number near keywords
    /(?:successful|completed|confirmed).*?(\d{4,})/gi,
  ];
  
  const allAmounts: number[] = [];
  for (const pattern of amountPatterns) {
    const matches = [...text.matchAll(pattern)];
    for (const match of matches) {
      const extractedAmount = parseFloat(match[1].replace(/,/g, ''));
      if (!isNaN(extractedAmount) && extractedAmount > 0) {
        allAmounts.push(extractedAmount);
      }
    }
  }
  
  // Find exact match first, then closest match
  if (allAmounts.includes(expectedAmount)) {
    amount = expectedAmount;
  } else {
    // Find amount within 1% tolerance
    for (const extracted of allAmounts) {
      if (Math.abs(extracted - expectedAmount) <= expectedAmount * 0.01) {
        amount = extracted;
        break;
      }
    }
  }
  
  // Extract transaction ID - comprehensive patterns for Pakistani banks
  let transactionId: string | null = null;
  const txnPatterns = [
    // Standard transaction ID patterns
    /(?:transaction\s*(?:id|no\.?|number|#)?|txn\s*(?:id|no\.?)?|ref(?:erence)?\s*(?:id|no\.?|number|#)?|trx\s*(?:id|no\.?)?)[:\s#]*([A-Z0-9]{6,25})/gi,
    // JazzCash patterns
    /(?:trx\s*id|transaction\s*id)[:\s]*([A-Z0-9]{10,20})/gi,
    /(?:jazzcash|jc)[:\s]*([A-Z0-9]{10,20})/gi,
    // EasyPaisa patterns  
    /(?:easypaisa|ep|easy\s*paisa)[:\s]*([A-Z0-9]{10,20})/gi,
    /(?:tid|trans\.?\s*id)[:\s]*([A-Z0-9]{8,20})/gi,
    // Bank specific patterns
    /(?:ubl|hbl|meezan|alfalah|mcb|abl|bop|nbp|faysal)[:\s]*([A-Z0-9]{10,20})/gi,
    // Generic alphanumeric IDs (common format)
    /([A-Z]{2,4}[0-9]{10,18})/g,
    /([0-9]{12,20}[A-Z]{0,4})/g,
    // Standalone long numbers that look like transaction IDs
    /\b([0-9]{10,16})\b/g,
  ];
  
  for (const pattern of txnPatterns) {
    const matches = [...text.matchAll(pattern)];
    for (const match of matches) {
      const potentialId = match[1] || match[0];
      // Clean and validate
      const cleanId = potentialId.replace(/[^A-Z0-9]/gi, '').toUpperCase();
      // Must contain at least some digits (pure letters like "SUCCESSFUL" are not valid IDs)
      const hasDigits = /\d/.test(cleanId);
      if (cleanId.length >= 8 && cleanId.length <= 25 && hasDigits) {
        // Avoid phone numbers (starting with 03)
        if (!cleanId.startsWith('03') || cleanId.length > 11) {
          transactionId = cleanId;
          break;
        }
      }
    }
    if (transactionId) break;
  }
  
  console.log("Parsed OCR result:", { receiverName, amount, transactionId, foundAmounts: allAmounts });
  
  return {
    extractedText: text,
    receiverName,
    amount,
    transactionId,
  };
}

// Check if transaction ID was already used
async function isTransactionIdUsed(supabase: any, transactionId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('used_transaction_ids')
    .select('id')
    .eq('transaction_id', transactionId)
    .maybeSingle();
  
  return !!data;
}

// Check if screenshot hash was already used
async function isScreenshotHashUsed(supabase: any, hash: string, depositId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('deposits')
    .select('id')
    .eq('screenshot_hash', hash)
    .neq('id', depositId)
    .eq('status', 'approved')
    .maybeSingle();
  
  return !!data;
}

// Credit referral bonus to the referred user
async function creditReferralBonus(supabase: any, userId: string): Promise<boolean> {
  try {
    // Check if user was referred and hasn't received bonus yet
    const { data: profile } = await supabase
      .from('profiles')
      .select('referred_by, referral_bonus_given, balance')
      .eq('user_id', userId)
      .single();
    
    if (!profile?.referred_by || profile?.referral_bonus_given) {
      console.log("User not eligible for referral bonus:", { 
        hasReferrer: !!profile?.referred_by, 
        bonusAlreadyGiven: profile?.referral_bonus_given 
      });
      return false;
    }
    
    console.log("User was referred, crediting Rs 500 bonus to referred user");
    
    // Credit Rs 500 to the REFERRED user (current user)
    const newBalance = (profile.balance || 0) + 500;
    
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ 
        balance: newBalance,
        referral_bonus_given: true 
      })
      .eq('user_id', userId);
    
    if (updateError) {
      console.error("Error updating profile balance:", updateError);
      return false;
    }
    
    // Create transaction record for the bonus (locked status)
    await supabase
      .from('transactions')
      .insert({
        user_id: userId,
        amount: 500,
        type: 'Referral Bonus',
        status: 'locked',
        description: 'Referral bonus credited on first deposit. Unlocks after first assignment approval.',
      });
    
    // Update the referral record with the bonus amount
    await supabase
      .from('referrals')
      .update({ bonus_amount: 500 })
      .eq('referred_id', userId);
    
    console.log("Referral bonus of Rs 500 credited successfully to referred user");
    return true;
  } catch (error) {
    console.error("Error in creditReferralBonus:", error);
    return false;
  }
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { depositId, screenshotUrl, expectedAmount, userId, screenshotHash } = await req.json() as VerificationRequest;
    
    console.log("Verifying payment:", { depositId, expectedAmount, userId });
    
    // Initialize Supabase client with service role
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    
    // Step 1: Check screenshot hash for duplicates
    if (screenshotHash) {
      const hashUsed = await isScreenshotHashUsed(supabase, screenshotHash, depositId);
      if (hashUsed) {
        console.log("Duplicate screenshot detected!");
        await supabase
          .from('deposits')
          .update({
            verification_status: 'rejected',
            verification_notes: 'Duplicate screenshot detected. This screenshot has already been used for another deposit.',
            status: 'rejected',
            screenshot_hash: screenshotHash,
          })
          .eq('id', depositId);
        
        return new Response(
          JSON.stringify({ 
            success: false,
            status: 'rejected',
            message: 'This screenshot has already been used for another deposit. Please upload a new payment screenshot.',
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }
    
    // Step 2: Extract text from image using AI Vision
    const extractedText = await extractTextFromImage(screenshotUrl);
    
    // Step 3: Parse OCR text
    const ocrResult = parseOCRText(extractedText, expectedAmount);
    
    // Step 4: Check transaction ID for duplicates
    if (ocrResult.transactionId) {
      const txnUsed = await isTransactionIdUsed(supabase, ocrResult.transactionId);
      if (txnUsed) {
        console.log("Duplicate transaction ID detected:", ocrResult.transactionId);
        await supabase
          .from('deposits')
          .update({
            ocr_text: extractedText,
            ocr_receiver_name: ocrResult.receiverName,
            ocr_amount: ocrResult.amount,
            ocr_transaction_id: ocrResult.transactionId,
            screenshot_hash: screenshotHash,
            verification_status: 'rejected',
            verification_notes: 'Duplicate transaction ID detected. This payment receipt has already been used.',
            status: 'rejected',
          })
          .eq('id', depositId);
        
        return new Response(
          JSON.stringify({ 
            success: false,
            status: 'rejected',
            message: 'This transaction ID has already been used for another deposit. Please make a new payment.',
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    }
    
    // Step 5: Determine verification status
    let verificationStatus = 'pending';
    let verificationNotes = '';
    let referralBonusCredited = false;
    
    const receiverFound = ocrResult.receiverName?.toLowerCase().includes('imtiyaz') || false;
    const amountMatched = ocrResult.amount !== null && Math.abs(ocrResult.amount - expectedAmount) <= expectedAmount * 0.01;
    const transactionIdFound = !!ocrResult.transactionId;
    
    if (receiverFound && amountMatched) {
      verificationStatus = 'approved';
      verificationNotes = `Payment verified: Receiver name matched, Amount Rs ${ocrResult.amount} matched expected Rs ${expectedAmount}`;
      if (transactionIdFound) {
        verificationNotes += `, Transaction ID: ${ocrResult.transactionId}`;
      }
      
      // Save transaction ID to prevent reuse
      if (ocrResult.transactionId) {
        await supabase
          .from('used_transaction_ids')
          .insert({
            transaction_id: ocrResult.transactionId,
            user_id: userId,
            deposit_id: depositId,
          });
      }
      
      // Credit referral bonus on first deposit
      referralBonusCredited = await creditReferralBonus(supabase, userId);
    } else {
      verificationStatus = 'pending';
      const issues: string[] = [];
      if (!receiverFound) issues.push('Receiver name not found');
      if (!amountMatched) issues.push(`Amount mismatch: found ${ocrResult.amount}, expected ${expectedAmount}`);
      if (!transactionIdFound) issues.push('Transaction ID not found');
      verificationNotes = `Manual review needed: ${issues.join(', ')}`;
    }
    
    console.log("Verification result:", { verificationStatus, verificationNotes });
    
    // Step 6: Update deposit
    await supabase
      .from('deposits')
      .update({
        ocr_text: extractedText,
        ocr_receiver_name: ocrResult.receiverName,
        ocr_amount: ocrResult.amount,
        ocr_transaction_id: ocrResult.transactionId,
        screenshot_hash: screenshotHash,
        verification_status: verificationStatus,
        verification_notes: verificationNotes,
        verified_at: verificationStatus === 'approved' ? new Date().toISOString() : null,
        status: verificationStatus === 'approved' ? 'approved' : 'pending',
      })
      .eq('id', depositId);
    
    return new Response(
      JSON.stringify({ 
        success: verificationStatus === 'approved',
        status: verificationStatus,
        message: verificationStatus === 'approved' 
          ? 'Payment verified successfully!' 
          : 'Payment submitted for manual review. You will be notified once verified.',
        referralBonusCredited,
        ocrResult: {
          receiverFound,
          amountMatched,
          transactionIdFound,
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in verify-payment function:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return new Response(
      JSON.stringify({ 
        success: false, 
        status: 'error',
        message: errorMessage 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});