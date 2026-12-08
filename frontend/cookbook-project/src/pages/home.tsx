import { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import SearchBar from "../components/searchbar";
import CategoryCard from "../components/category";
import Footer from "../components/footer";

interface Categories {
  categories: Category[];
}

const initCategories = {
  categories: [],
};

interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

interface MealArr {
  meals: MealData[];
}

const initMealArr = {
  meals: [],
};

interface MealData {
  idMeal: string;
  strMeal: string;
  strMealAlternate: string;
  strCategory: string;
  strArea: string;
  strCountry: string;
  strMealThumb: string;
  strInstructions: string;
  strTags: string;
  strYoutube: string;
  strIngredient1: string;
  strIngredient2: string;
  strIngredient3: string;
  strIngredient4: string;
  strIngredient5: string;
  strIngredient6: string;
  strIngredient7: string;
  strIngredient8: string;
  strIngredient9: string;
  strIngredient10: string;
  strIngredient11: string;
  strIngredient12: string;
  strIngredient13: string;
  strIngredient14: string;
  strIngredient15: string;
  strIngredient16: string;
  strIngredient17: string;
  strIngredient18: string;
  strIngredient19: string;
  strIngredient20: string;
  strMeasure1: string;
  strMeasure2: string;
  strMeasure3: string;
  strMeasure4: string;
  strMeasure5: string;
  strMeasure6: string;
  strMeasure7: string;
  strMeasure8: string;
  strMeasure9: string;
  strMeasure10: string;
  strMeasure11: string;
  strMeasure12: string;
  strMeasure13: string;
  strMeasure14: string;
  strMeasure15: string;
  strMeasure16: string;
  strMeasure17: string;
  strMeasure18: string;
  strMeasure19: string;
  strMeasure20: string;
  strSource: string;
  strImageSource: string;
  strCreativeCommonsConfirmed: string;
  dateModified: string;
}

function HomePage() {
  const url = new URL(`https://www.themealdb.com/api/json/v1/1/categories.php`);
  const [data, setData] = useState<Categories>(initCategories);
  const [mealOfDay, setMealOfDay] = useState<MealArr>();
  const [date, setDate] = useState<Date>();

  // SET TIMER FOR MEAL OF DAY
  const trackDate = () => {
    // Function to highlight the current date on the calendar
    function getNewDate() {
      const today = new Date();
      setDate(today);
      // Logic to highlight today's date on your calendar goes here
      console.log("Highlighted Date:", today.toDateString());
    }
    // Initial call to highlight today's date
    getNewDate();
    // Set an interval to check the date every hour (3600000 ms)
    setInterval(function () {
      const now = new Date();
      if (now.getHours() === 0) {
        // Check if it's midnight
        getNewDate();
      }
    }, 3600000);
  };

  trackDate;

  // FETCH MEAL OF THE DAY
  useEffect(() => {
    const fetchRandomMeal = async () => {
      try {
        const response = await fetch(
          "https://www.themealdb.com/api/json/v1/1/random.php",
        );

        if (!response.ok) throw new Error();

        const meal = await response.json();
        console.log("MEAL OF DAY:", meal);
        setMealOfDay(meal);
      } catch (err) {
        console.error("ERROR:", err);
      }
    };

    fetchRandomMeal();
  }, [date]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error();
        }

        const categories = await response.json();

        setData(categories);
        console.log("CATEGORIES:", categories);
      } catch (err) {
        console.log("ERROR:", err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div>
      <header>
        <Navbar />
        <div id="heroContainer">
          <img
            src="./images/victoria-shes-food-unsplash.jpg"
            alt="Display of food"
            id="heroImg"
          />
          <div id="heroText">
            <h1>Welcome back to CookBook!</h1>
            <SearchBar id="heroSearch" />
          </div>
        </div>
      </header>
      <main>
        <div className="mainContent">
          <section>
            <h2>Meal of the day</h2>
            <div>
              {mealOfDay?.meals.map((meal: MealData) => {
                return (
                  <div>
                    <ul>
                      <li>{meal.strMeal}</li>
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
          <section id="categories">
            <h2 id="categoriesHeader">Explore by Category</h2>
            <div id="categoryDiv">
              {data.categories.map((category: Category) => {
                return (
                  <div>
                    <CategoryCard
                      idCategory={category.idCategory}
                      strCategory={category.strCategory}
                      strCategoryThumb={category.strCategoryThumb}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
