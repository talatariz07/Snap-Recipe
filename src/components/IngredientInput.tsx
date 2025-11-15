import { useState, useRef } from "react";
import { Upload, Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface IngredientInputProps {
  onIngredientsDetected: (ingredients: string[]) => void;
}

const IngredientInput = ({ onIngredientsDetected }: IngredientInputProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [manualIngredient, setManualIngredient] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      // Convert image to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Image = reader.result as string;
        
        // Call edge function to recognize ingredients
        const { data, error } = await supabase.functions.invoke("recognize-ingredients", {
          body: { imageData: base64Image },
        });

        if (error) throw error;

        if (data.ingredients && data.ingredients.length > 0) {
          onIngredientsDetected(data.ingredients);
        } else {
          toast({
            title: "No ingredients found",
            description: "Try uploading a clearer image",
            variant: "destructive",
          });
        }
      };
      
      reader.readAsDataURL(file);
    } catch (error: any) {
      console.error("Error recognizing ingredients:", error);
      toast({
        title: "Recognition failed",
        description: error.message || "Failed to recognize ingredients from image",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleAddManual = () => {
    if (manualIngredient.trim()) {
      onIngredientsDetected([manualIngredient.trim()]);
      setManualIngredient("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddManual();
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* Photo Upload */}
      <div 
        className="relative group cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="border-2 border-dashed border-border hover:border-primary rounded-2xl p-8 text-center transition-all bg-card hover:shadow-warm">
          {isUploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
              <p className="text-sm text-muted-foreground">Analyzing ingredients...</p>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-warm group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Upload Photo</h3>
              <p className="text-sm text-muted-foreground">
                Take a photo of your ingredients and let AI identify them
              </p>
            </>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
          disabled={isUploading}
        />
      </div>

      {/* Manual Input */}
      <div className="border-2 border-border rounded-2xl p-8 bg-card">
        <div className="w-16 h-16 bg-gradient-to-r from-secondary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft">
          <Plus className="w-8 h-8 text-white" />
        </div>
        <h3 className="font-semibold mb-2 text-center">Type Ingredients</h3>
        <p className="text-sm text-muted-foreground text-center mb-4">
          Manually add ingredients one by one
        </p>
        <div className="flex gap-2">
          <Input
            placeholder="e.g., tomatoes"
            value={manualIngredient}
            onChange={(e) => setManualIngredient(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button 
            onClick={handleAddManual}
            disabled={!manualIngredient.trim()}
            className="bg-secondary hover:bg-secondary/90"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default IngredientInput;