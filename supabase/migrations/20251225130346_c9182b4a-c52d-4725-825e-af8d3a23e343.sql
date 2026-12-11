-- Create trigger to unlock withdrawals after first submission
CREATE OR REPLACE FUNCTION public.unlock_withdraw_on_first_submission()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Update profile to unlock withdrawals on first submission
  UPDATE public.profiles
  SET first_withdraw_unlocked = true
  WHERE user_id = NEW.user_id
    AND first_withdraw_unlocked = false;
  
  RETURN NEW;
END;
$$;

-- Create trigger on submissions table
DROP TRIGGER IF EXISTS on_first_submission ON public.submissions;
CREATE TRIGGER on_first_submission
  AFTER INSERT ON public.submissions
  FOR EACH ROW
  EXECUTE FUNCTION public.unlock_withdraw_on_first_submission();