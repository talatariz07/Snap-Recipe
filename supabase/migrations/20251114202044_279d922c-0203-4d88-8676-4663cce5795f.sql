-- Fix search path for the function
DROP FUNCTION IF EXISTS public.get_recipe_avg_rating(UUID);

CREATE OR REPLACE FUNCTION public.get_recipe_avg_rating(recipe_id_param UUID)
RETURNS NUMERIC
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(AVG(rating), 0)::NUMERIC(3,2)
  FROM public.user_ratings
  WHERE recipe_id = recipe_id_param;
$$;