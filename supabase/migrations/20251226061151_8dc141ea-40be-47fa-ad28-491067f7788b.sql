-- Add withdraw_fee_paid field to profiles
ALTER TABLE public.profiles
ADD COLUMN withdraw_fee_paid boolean DEFAULT false;

-- Add withdraw_fee_deposit_id to track the payment
ALTER TABLE public.profiles
ADD COLUMN withdraw_fee_deposit_id uuid REFERENCES public.deposits(id);