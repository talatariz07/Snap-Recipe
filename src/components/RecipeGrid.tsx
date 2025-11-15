import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import RecipeCard from "./RecipeCard";

interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: any[];
  instructions: any[];
  cuisine_type: string;
  difficulty: string;
  cooking_time: number;
  prep_time: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  dietary_tags: string[];
  image_url?: string;
  matchScore?: number;
}

interface RecipeGridProps {
  ingredients: string[];
  dietaryPreferences: string[];
}

const RecipeGrid = ({ ingredients, dietaryPreferences }: RecipeGridProps) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchRecipes = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase.functions.invoke("generate-recipes", {
          body: { 
            ingredients, 
            dietaryPreferences 
          },
        });

        if (error) throw error;

        if (data.recipes) {
          setRecipes(data.recipes);
        }
      } catch (error: any) {
        console.error("Error fetching recipes:", error);
        toast({
          title: "Failed to generate recipes",
          description: error.message || "Please try again",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecipes();
  }, [ingredients, dietaryPreferences, toast]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-lg text-muted-foreground">Generating delicious recipes...</p>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-muted-foreground">No recipes found. Try different ingredients!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">
        Found {recipes.length} Recipe{recipes.length !== 1 ? 's' : ''} For You
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id || recipe.name} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default RecipeGrid;