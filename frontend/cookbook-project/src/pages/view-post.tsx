import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";

interface Ingredient {
  id: number;
  name: string;
  quantity: number;
  measure: string;
}

interface Instruction {
  id: number;
  name: string;
}

interface Allergen {
  name: string;
}

interface Category {
  name: string;
}

interface DietTag {
  name: string;
}

interface Image {
  id: number;
  recipe_id: number;
  image_path: string;
}

interface UserPost {
  id: number;
  recipe_name: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  allergens: Allergen[];
  categories: Category[];
  dietary_tags: DietTag[];
  description: string;
  author_id: number;
  author_username: string;
  images: Image[];
}

let newFavsList: Array<string> = [];

function ViewPost() {
  const location = useLocation();
  const mealId = location.state;
  const [recipe, setRecipe] = useState<UserPost>();
  const [thumbnail, setThumbnail] = useState<string>();
  const [imagePath, setImagePath] = useState<string>();

  const url = new URL(
    `http://127.0.0.1:5000/api/recipes/${mealId}`,
  );

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error();
        }

        const recipe = (await response.json()) as UserPost;
        setRecipe(recipe);
        if (recipe.images[0]?.image_path) {
          setThumbnail(recipe.images[0]?.image_path);
        }
      } catch (err) {
        console.error("ERROR:", err);
      }
    };

    fetchRecipe();
  }, []);

  useEffect(() => {
    console.log("THUMBNAIL:", thumbnail);
    setImagePath(`http://127.0.0.1:5000/api/${thumbnail}`);
  }, [thumbnail]);
  useEffect(() => {
    console.log("IMAGE PATH:", imagePath);
  }, [imagePath]);

  return (
    <div>
      <Navbar />
      <main>
        <div>
          <h1>{recipe?.recipe_name}</h1>
          {recipe?.images.length > 0 && (
            <img
            src={imagePath}
            alt="Recipe thumbnail"
            width={250}
            height={250}
            className="recipe-thumbnail"
            />
        )}
            <div>
            </div>
        </div>
      </main>
    </div>
  );
}

export default ViewPost;
