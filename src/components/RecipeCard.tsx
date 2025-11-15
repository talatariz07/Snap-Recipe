import { Clock, ChefHat, Flame, Heart } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Recipe {
  id?: string;
  name: string;
  description?: string;
  ingredients: any[];
  instructions: any[];
  cuisine_type?: string;
  difficulty?: string;
  cooking_time?: number;
  prep_time?: number;
  servings?: number;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  dietary_tags?: string[];
  image_url?: string;
  matchScore?: number;
}

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  const totalTime = (recipe.prep_time || 0) + (recipe.cooking_time || 0);
  
  const getDifficultyColor = (difficulty?: string) => {
    switch (difficulty) {
      case "easy": return "bg-secondary";
      case "medium": return "bg-primary";
      case "hard": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:shadow-warm transition-all group overflow-hidden">
          <div className="h-48 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 overflow-hidden relative">
            {recipe.image_url ? (
              <img 
                src={recipe.image_url} 
                alt={recipe.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-warm">
                  <ChefHat className="w-10 h-10 text-white" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-sm text-foreground">{recipe.cuisine_type || 'Delicious'} Recipe</p>
                  <p className="text-xs text-muted-foreground mt-1">Ready in {(recipe.prep_time || 0) + (recipe.cooking_time || 0)} minutes</p>
                </div>
              </div>
            )}
          </div>
          
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-lg line-clamp-2">{recipe.name}</h3>
              {recipe.matchScore && (
                <Badge variant="secondary" className="shrink-0">
                  {Math.round(recipe.matchScore * 100)}% match
                </Badge>
              )}
            </div>
            {recipe.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                {recipe.description}
              </p>
            )}
          </CardHeader>
          
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {recipe.difficulty && (
                <Badge className={getDifficultyColor(recipe.difficulty)}>
                  {recipe.difficulty}
                </Badge>
              )}
              {recipe.cuisine_type && (
                <Badge variant="outline">{recipe.cuisine_type}</Badge>
              )}
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {totalTime > 0 && (
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{totalTime}m</span>
                </div>
              )}
              {recipe.calories && (
                <div className="flex items-center gap-1">
                  <Flame className="w-4 h-4" />
                  <span>{recipe.calories} cal</span>
                </div>
              )}
            </div>
          </CardContent>
          
          <CardFooter>
            <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              View Recipe
            </Button>
          </CardFooter>
        </Card>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{recipe.name}</DialogTitle>
          <DialogDescription>
            {recipe.description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Recipe Info */}
          <div className="flex flex-wrap gap-2">
            {recipe.difficulty && (
              <Badge className={getDifficultyColor(recipe.difficulty)}>
                {recipe.difficulty}
              </Badge>
            )}
            {recipe.dietary_tags?.map(tag => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
          
          {/* Nutrition */}
          {recipe.calories && (
            <div className="grid grid-cols-4 gap-4 p-4 bg-muted rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{recipe.calories}</div>
                <div className="text-xs text-muted-foreground">Calories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">{recipe.protein}g</div>
                <div className="text-xs text-muted-foreground">Protein</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{recipe.carbs}g</div>
                <div className="text-xs text-muted-foreground">Carbs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{recipe.fat}g</div>
                <div className="text-xs text-muted-foreground">Fat</div>
              </div>
            </div>
          )}
          
          {/* Ingredients */}
          <div>
            <h4 className="font-semibold mb-3">Ingredients</h4>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing: any, i: number) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>
                    {typeof ing === 'string' ? ing : `${ing.amount} ${ing.unit} ${ing.name}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Instructions */}
          <div>
            <h4 className="font-semibold mb-3">Instructions</h4>
            <ol className="space-y-3">
              {recipe.instructions.map((step: string, i: number) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                    {i + 1}
                  </span>
                  <span className="flex-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RecipeCard;