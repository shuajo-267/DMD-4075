import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";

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


let newFavsList: Array<string> = [];

function ViewRecipe() {
  const location = useLocation();
  const mealId = location.state;
  // console.log(mealId);
  const [data, setData] = useState<MealArr>(initMealArr);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [measurements, setMeasurements] = useState<string[]>([]);
  const [mealKeys, setMealKeys] = useState<string[]>();
  const [currentFavMeal, setCurrentFavMeal] = useState("");
  const [favMealList, setFavMealList] = useState<string[]>([]);

  const url = new URL(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`,
  );

  // localStorage.setItem("favs", JSON.stringify(["53421", "52812"]));
  console.log("STORAGE:", localStorage);

  useEffect(() => {
    const retrievedFavs = localStorage.getItem("favs");
    if (retrievedFavs) {
      const parsedFavs: string[] = JSON.parse(retrievedFavs);
      console.log("PARSED FAVS:", parsedFavs);
      setFavMealList(parsedFavs);
    } else {
      setFavMealList([]);
    }
  }, []);

  const favoriteMeal = (event: React.MouseEvent<SVGElement>) => {
    const viewMealId = event.currentTarget.id;
    setCurrentFavMeal(viewMealId);

    if (favMealList !== null) {
      let updatedFavs = [...favMealList, viewMealId];

      console.log("UPDATED FAVS:", updatedFavs);
      setFavMealList(updatedFavs);
      localStorage.setItem("favs", JSON.stringify(updatedFavs));
    } else {
      let newFavList = [];
      newFavList.push(viewMealId);
      setFavMealList(newFavList);
    }
  };

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error();
        }

        const meals = (await response.json()) as MealArr;
        console.log("Meal:", meals.meals[0].strIngredient1);

        // SET INGREDIENTS
        const ingredientList = [];
        const filteredIngs = [];
        const ing1 = meals.meals[0].strIngredient1;
        const ing2 = meals.meals[0].strIngredient2;
        const ing3 = meals.meals[0].strIngredient3;
        const ing4 = meals.meals[0].strIngredient4;
        const ing5 = meals.meals[0].strIngredient5;
        const ing6 = meals.meals[0].strIngredient6;
        const ing7 = meals.meals[0].strIngredient7;
        const ing8 = meals.meals[0].strIngredient8;
        const ing9 = meals.meals[0].strIngredient9;
        const ing10 = meals.meals[0].strIngredient10;
        const ing11 = meals.meals[0].strIngredient11;
        const ing12 = meals.meals[0].strIngredient12;
        const ing13 = meals.meals[0].strIngredient13;
        const ing14 = meals.meals[0].strIngredient14;
        const ing15 = meals.meals[0].strIngredient15;
        const ing16 = meals.meals[0].strIngredient16;
        const ing17 = meals.meals[0].strIngredient17;
        const ing18 = meals.meals[0].strIngredient18;
        const ing19 = meals.meals[0].strIngredient19;
        const ing20 = meals.meals[0].strIngredient20;

        // SET MEASUREMENTS
        const measurementList = [];
        const filteredMeas = [];
        const meas1 = meals.meals[0].strMeasure1;
        const meas2 = meals.meals[0].strMeasure2;
        const meas3 = meals.meals[0].strMeasure3;
        const meas4 = meals.meals[0].strMeasure4;
        const meas5 = meals.meals[0].strMeasure5;
        const meas6 = meals.meals[0].strMeasure6;
        const meas7 = meals.meals[0].strMeasure7;
        const meas8 = meals.meals[0].strMeasure8;
        const meas9 = meals.meals[0].strMeasure9;
        const meas10 = meals.meals[0].strMeasure10;
        const meas11 = meals.meals[0].strMeasure11;
        const meas12 = meals.meals[0].strMeasure12;
        const meas13 = meals.meals[0].strMeasure13;
        const meas14 = meals.meals[0].strMeasure14;
        const meas15 = meals.meals[0].strMeasure15;
        const meas16 = meals.meals[0].strMeasure16;
        const meas17 = meals.meals[0].strMeasure17;
        const meas18 = meals.meals[0].strMeasure18;
        const meas19 = meals.meals[0].strMeasure19;
        const meas20 = meals.meals[0].strMeasure20;

        ingredientList.push(
          ing1,
          ing2,
          ing3,
          ing4,
          ing5,
          ing6,
          ing7,
          ing8,
          ing9,
          ing10,
          ing11,
          ing12,
          ing13,
          ing14,
          ing15,
          ing16,
          ing17,
          ing18,
          ing19,
          ing20,
        );
        measurementList.push(
          meas1,
          meas2,
          meas3,
          meas4,
          meas5,
          meas6,
          meas7,
          meas8,
          meas9,
          meas10,
          meas11,
          meas12,
          meas13,
          meas14,
          meas15,
          meas16,
          meas17,
          meas18,
          meas19,
          meas20,
        );

        const emptyIngs = [];
        const emptyMeas = [];

        for (let i of ingredientList) {
          if (i === "" || i === " " || i === null) {
            emptyIngs.push(i);
          } else {
            filteredIngs.push(i);
          }
        }

        for (let i of measurementList) {
          if (i === " " || i === "" || i === null) {
            emptyMeas.push(i);
          } else {
            filteredMeas.push(i);
          }
        }

        console.log("Filtered ingredients:", filteredIngs);
        console.log("Filtered measurements:", filteredMeas);

        setIngredients(filteredIngs);
        setMeasurements(filteredMeas);

        const keys = Object.keys(meals.meals[0]);

        // const ingredientKeys = keys.slice(10, 30);

        setData(meals);
        setMealKeys(keys);
      } catch (err) {
        console.error("ERROR:", err);
      }
    };

    fetchMeal();
  }, []);


  return (
    <div>
      <Navbar />
      <main>
        <div>
          {data.meals.map((meal: MealData) => {
            return (
              <div id="viewMealWrapper">
                <img
                  key={meal.idMeal}
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  id="mealImg"
                ></img>
                <div id="mealInfo">
                  <div id="nameAndFav">
                    <h1>{meal.strMeal}</h1>
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 50 50"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      onClick={favoriteMeal}
                      id={meal.idMeal}
                    >
                      <g clip-path="url(#clip0_122_19)">
                        <path
                          d="M43.4168 9.60419C42.3527 8.53961 41.0893 7.69512 39.6987 7.11894C38.3082 6.54277 36.8178 6.24622 35.3126 6.24622C33.8074 6.24622 32.317 6.54277 30.9264 7.11894C29.5359 7.69512 28.2725 8.53961 27.2084 9.60419L25.0001 11.8125L22.7918 9.60419C20.6424 7.45483 17.7272 6.24733 14.6876 6.24733C11.6479 6.24733 8.73278 7.45483 6.58342 9.60419C4.43406 11.7535 3.22656 14.6687 3.22656 17.7084C3.22656 20.748 4.43406 23.6632 6.58342 25.8125L25.0001 44.2292L43.4168 25.8125C44.4813 24.7484 45.3258 23.485 45.902 22.0945C46.4782 20.704 46.7747 19.2135 46.7747 17.7084C46.7747 16.2032 46.4782 14.7127 45.902 13.3222C45.3258 11.9317 44.4813 10.6683 43.4168 9.60419Z"
                          stroke="#1E1E1E"
                          stroke-width="1.6"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          id="heartOutline"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_122_19">
                          <rect width="50" height="50" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <div id="listInfoWrapper">
                    <div id="ingrdWrapper">
                      <h2>Ingredients:</h2>
                      <ul>
                        {ingredients.map((ing: string) => {
                          return (
                            <div>
                              <li>{ing}</li>
                            </div>
                          )
                        })}
                      </ul>
                    </div>
                    <div id="allerWrapper">
                      <h2>Measurements:</h2>
                      <ul>
                        {measurements.map((meas: string) => {
                          return (
                            <div>
                              <li>{meas}</li>
                            </div>
                          )
                        })}
                      </ul>
                    </div>
                  </div>
                  {/* <div id="other-info">
                    <div id="tags">
                      <h3>Tags</h3>
                      <p>{meal.strTags}</p>
                    </div>
                    <div>
                      <h3>Video</h3>
                      <p><a href={meal.strYoutube}>Video Link</a></p>
                    </div>
                  </div> */}
                  <div id="instrWrapper">
                    <h2>Instructions:</h2>
                    <p>{meal.strInstructions}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default ViewRecipe;
