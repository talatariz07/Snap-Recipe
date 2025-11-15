import { useState } from "react";
import { Upload, Search, ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import IngredientInput from "@/components/IngredientInput";
import RecipeGrid from "@/components/RecipeGrid";
import DietaryFilters from "@/components/DietaryFilters";

const Index = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [dietaryPrefs, setDietaryPrefs] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const handleIngredientsDetected = (detectedIngredients: string[]) => {
    setIngredients(prev => [...new Set([...prev, ...detectedIngredients])]);
    toast({
      title: "Ingredients detected!",
      description: `Found ${detectedIngredients.length} ingredients`,
    });
  };

  const handleRemoveIngredient = (ingredient: string) => {
    setIngredients(prev => prev.filter(i => i !== ingredient));
  };

  const handleSearch = () => {
    if (ingredients.length === 0) {
      toast({
        title: "Add ingredients first",
        description: "Please add some ingredients to search for recipes",
        variant: "destructive",
      });
      return;
    }
    setIsSearching(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 py-16 relative">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <ChefHat className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Recipe Generator</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-glow to-secondary bg-clip-text text-transparent">
              Turn Your Ingredients Into Delicious Meals
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              Upload a photo of your ingredients or type them in. Our AI will suggest amazing recipes tailored to your preferences.
            </p>
          </div>

          {/* Ingredient Input Section */}
          <div className="max-w-4xl mx-auto">
            <IngredientInput onIngredientsDetected={handleIngredientsDetected} />
            
            {/* Selected Ingredients */}
            {ingredients.length > 0 && (
              <div className="mt-6 p-6 bg-card rounded-2xl shadow-soft border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Search className="w-5 h-5 text-primary" />
                  Selected Ingredients ({ingredients.length})
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {ingredients.map((ingredient) => (
                    <Badge 
                      key={ingredient}
                      variant="secondary"
                      className="px-3 py-1 cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                      onClick={() => handleRemoveIngredient(ingredient)}
                    >
                      {ingredient} ×
                    </Badge>
                  ))}
                </div>
                
                <DietaryFilters 
                  selectedPrefs={dietaryPrefs}
                  onPrefsChange={setDietaryPrefs}
                />
                
                <Button 
                  onClick={handleSearch}
                  className="w-full mt-4 bg-gradient-to-r from-primary to-primary-glow hover:shadow-warm transition-all"
                  size="lg"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Find Recipes
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Results Section */}
      {isSearching && (
        <section className="container mx-auto px-4 py-12">
          <RecipeGrid 
            ingredients={ingredients}
            dietaryPreferences={dietaryPrefs}
          />
        </section>
      )}

      {/* Features Section */}
      {!isSearching && (
        <section className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-warm">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Photo Recognition</h3>
              <p className="text-muted-foreground">Upload ingredient photos and let AI identify them instantly</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-secondary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Smart Matching</h3>
              <p className="text-muted-foreground">Get personalized recipes based on your dietary needs</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Easy Discovery</h3>
              <p className="text-muted-foreground">Filter by time, difficulty, and cuisine preferences</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;