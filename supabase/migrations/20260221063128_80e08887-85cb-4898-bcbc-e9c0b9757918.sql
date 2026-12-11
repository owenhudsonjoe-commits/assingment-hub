-- Allow users to update their own assignments (for extending deadlines)
CREATE POLICY "Users can update own assignments"
ON public.assignments
FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);