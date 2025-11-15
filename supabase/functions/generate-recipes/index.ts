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
    const { ingredients, dietaryPreferences } = await req.json();
    
    if (!ingredients || ingredients.length === 0) {
      throw new Error("No ingredients provided");
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // First, check database for matching recipes
    let query = supabase
      .from("recipes")
      .select("*");

    // Filter by dietary preferences if provided
    if (dietaryPreferences && dietaryPreferences.length > 0) {
      query = query.contains("dietary_tags", dietaryPreferences);
    }

    const { data: existingRecipes } = await query;

    // Score existing recipes by ingredient match
    const scoredRecipes = existingRecipes?.map(recipe => {
      const recipeIngredients = recipe.ingredients.map((i: any) => 
        i.name.toLowerCase()
      );
      const matchCount = ingredients.filter((ing: string) => 
        recipeIngredients.some((ri: string) => 
          ri.includes(ing.toLowerCase()) || ing.toLowerCase().includes(ri)
        )
      ).length;
      
      return {
        ...recipe,
        matchScore: matchCount / ingredients.length
      };
    }).filter(r => r.matchScore > 0.3) // At least 30% match
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5) || [];

    console.log(`Found ${scoredRecipes.length} matching recipes in database`);

    // If we have good matches, return them
    if (scoredRecipes.length >= 3) {
      return new Response(
        JSON.stringify({ recipes: scoredRecipes }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Otherwise, generate new recipe suggestions using AI
    console.log("Generating recipe suggestions with AI...");

    const dietaryText = dietaryPreferences?.length > 0 
      ? `Dietary requirements: ${dietaryPreferences.join(", ")}.` 
      : "";

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are a professional chef and recipe generator. Generate creative, delicious recipes based on available ingredients. ${dietaryText} Return ONLY valid JSON matching this exact structure:
{
  "recipes": [
    {
      "name": "Recipe Name",
      "description": "Brief description",
      "ingredients": [{"name": "ingredient", "amount": "1", "unit": "cup"}],
      "instructions": ["Step 1", "Step 2"],
      "cuisine_type": "Italian/Mexican/Asian/etc",
      "difficulty": "easy/medium/hard",
      "cooking_time": 30,
      "prep_time": 15,
      "servings": 4,
      "calories": 350,
      "protein": 20,
      "carbs": 45,
      "fat": 12,
      "dietary_tags": ["vegetarian", "gluten-free"]
    }
  ]
}`
          },
          {
            role: "user",
            content: `Generate 3 creative recipe suggestions using these ingredients: ${ingredients.join(", ")}. ${dietaryText}`
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI API error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits depleted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    console.log("AI generated recipes");
    
    // Parse AI response
    let aiRecipes;
    try {
      const parsed = JSON.parse(content);
      aiRecipes = parsed.recipes || [];
    } catch (e) {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse AI response");
    }

    // Combine database recipes with AI-generated ones
    const allRecipes = [...scoredRecipes, ...aiRecipes];

    return new Response(
      JSON.stringify({ recipes: allRecipes }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in generate-recipes:", error);
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
