import { Badge } from "@/components/ui/badge";
import { Leaf, Wheat, EggOff, Fish } from "lucide-react";

interface DietaryFiltersProps {
  selectedPrefs: string[];
  onPrefsChange: (prefs: string[]) => void;
}

const dietaryOptions = [
  { value: "vegetarian", label: "Vegetarian", icon: Leaf },
  { value: "vegan", label: "Vegan", icon: EggOff },
  { value: "gluten-free", label: "Gluten Free", icon: Wheat },
  { value: "pescatarian", label: "Pescatarian", icon: Fish },
];

const DietaryFilters = ({ selectedPrefs, onPrefsChange }: DietaryFiltersProps) => {
  const togglePref = (pref: string) => {
    if (selectedPrefs.includes(pref)) {
      onPrefsChange(selectedPrefs.filter(p => p !== pref));
    } else {
      onPrefsChange([...selectedPrefs, pref]);
    }
  };

  return (
    <div>
      <h4 className="text-sm font-medium mb-3">Dietary Preferences (Optional)</h4>
      <div className="flex flex-wrap gap-2">
        {dietaryOptions.map(({ value, label, icon: Icon }) => (
          <Badge
            key={value}
            variant={selectedPrefs.includes(value) ? "default" : "outline"}
            className={`cursor-pointer transition-all ${
              selectedPrefs.includes(value)
                ? "bg-secondary hover:bg-secondary/90"
                : "hover:bg-secondary/10"
            }`}
            onClick={() => togglePref(value)}
          >
            <Icon className="w-3 h-3 mr-1" />
            {label}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default DietaryFilters;