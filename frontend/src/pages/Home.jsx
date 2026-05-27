import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import PaginationComponent from "../components/PaginationComponent";
import { useLocation } from "react-router";
import { useNavigate } from "react-router";
import axios from '../helpers/axios.js'
function Home() {
  let navigate = useNavigate();
  let location = useLocation();
  let searchParams = new URLSearchParams(location.search);
  let page = parseInt(searchParams.get('page')) || 1;
  let [recipes, setRecipes] = useState([]);
  let [links, setLinks] = useState(null);
  
  useEffect(() => {
    axios.get(`api/recipes?page=${page}`)
      .then(response => {
        setRecipes(response.data.recipes); 
        setLinks(response.data.links);
        window.scrollTo({top: 0, left: 0, behavior: 'smooth'});
      })
      .catch(error => console.error('Error:', error.response.data.message));
  }, [page]);

  let deleteRecipe = (_id) => {
    if(recipes.length == 1 && page > 1){
      navigate(`/?page=${page - 1}`);
    }else{
      setRecipes(recipes.filter(recipe => recipe._id !== _id));
    }
  }

  
  return (
    <>
    <div className='space-y-4 grid grid-cols-2 gap-4'>
      {recipes.length > 0 && recipes.map((recipe) => (
        <RecipeCard recipe={recipe} key={recipe._id} deleteRecipe={deleteRecipe} />
      ))}
    </div>
    <div className="flex justify-center mt-4 mb-4">
      <PaginationComponent page={page} links={links} />
    </div>
    </>
  )
}

export default Home