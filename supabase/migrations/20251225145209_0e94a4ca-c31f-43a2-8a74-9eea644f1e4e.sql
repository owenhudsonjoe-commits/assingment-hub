-- Add OCR verification fields to deposits table
ALTER TABLE public.deposits 
ADD COLUMN IF NOT EXISTS ocr_text TEXT,
ADD COLUMN IF NOT EXISTS ocr_receiver_name TEXT,
ADD COLUMN IF NOT EXISTS ocr_amount NUMERIC,
ADD COLUMN IF NOT EXISTS ocr_transaction_id TEXT,
ADD COLUMN IF NOT EXISTS screenshot_hash TEXT,
ADD COLUMN IF NOT EXISTS verification_status TEXT DEFAULT 'pending' CHECK (verification_status IN ('pending', 'approved', 'rejected', 'manual_review')),
ADD COLUMN IF NOT EXISTS verification_notes TEXT,
ADD COLUMN IF NOT EXISTS verified_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS verified_by UUID,
ADD COLUMN IF NOT EXISTS upload_attempts INTEGER DEFAULT 1;

-- Create unique index on transaction_id to prevent reuse
CREATE UNIQUE INDEX IF NOT EXISTS idx_deposits_ocr_transaction_id 
ON public.deposits (ocr_transaction_id) 
WHERE ocr_transaction_id IS NOT NULL;

-- Create unique index on screenshot_hash to prevent duplicate screenshots
CREATE UNIQUE INDEX IF NOT EXISTS idx_deposits_screenshot_hash 
ON public.deposits (screenshot_hash) 
WHERE screenshot_hash IS NOT NULL;

-- Create index for admin queries on pending reviews
CREATE INDEX IF NOT EXISTS idx_deposits_verification_status 
ON public.deposits (verification_status);

-- Add admin role policy for managing deposits
CREATE POLICY "Admins can view all deposits" 
ON public.deposits 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update all deposits" 
ON public.deposits 
FOR UPDATE 
USING (public.has_role(auth.uid(), 'admin'));

-- Create table for tracking used transaction IDs (extra security layer)
CREATE TABLE IF NOT EXISTS public.used_transaction_ids (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  transaction_id TEXT NOT NULL UNIQUE,
  deposit_id UUID REFERENCES public.deposits(id),
  user_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on used_transaction_ids
ALTER TABLE public.used_transaction_ids ENABLE ROW LEVEL SECURITY;

-- Only admins can view used transaction IDs
CREATE POLICY "Admins can view used transaction IDs" 
ON public.used_transaction_ids 
FOR SELECT 
USING (public.has_role(auth.uid(), 'admin'));

-- System can insert (via service role)
CREATE POLICY "Service role can insert transaction IDs" 
ON public.used_transaction_ids 
FOR INSERT 
WITH CHECK (true);