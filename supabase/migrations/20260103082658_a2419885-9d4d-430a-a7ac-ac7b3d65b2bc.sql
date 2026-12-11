
-- Create function to unlock referral bonus when first submission is approved
CREATE OR REPLACE FUNCTION public.unlock_referral_bonus_on_approval()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  -- Only trigger when status changes to 'approved'
  IF NEW.status = 'approved' AND (OLD.status IS NULL OR OLD.status != 'approved') THEN
    -- Update transaction status from 'locked' to 'approved' for referral bonus
    UPDATE public.transactions
    SET status = 'approved',
        updated_at = now()
    WHERE user_id = NEW.user_id
      AND type = 'Referral Bonus'
      AND status = 'locked';
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger on submissions table
DROP TRIGGER IF EXISTS unlock_referral_bonus_trigger ON public.submissions;
CREATE TRIGGER unlock_referral_bonus_trigger
AFTER UPDATE ON public.submissions
FOR EACH ROW
EXECUTE FUNCTION public.unlock_referral_bonus_on_approval();
