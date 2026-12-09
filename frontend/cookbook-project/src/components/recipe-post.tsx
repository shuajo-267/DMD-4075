import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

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

interface PostId {
  postId: number;
}

function RecipePost({ postId }: PostId) {
  const [userPost, setUserPost] = useState<UserPost>();
  const [thumbnail, setThumbnail] = useState<string>();
  const [imagePath, setImagePath] = useState<string>();
  const navigate = useNavigate();

  // FETCH USER POSTS
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(
          `http://127.0.0.1:5000/api/recipes/${postId}`,
        );
        console.log("Post Response:", response);

        if (!response.ok) throw new Error();

        const post = (await response.json()) as UserPost;
        setUserPost(post);
        if (post.images[0]?.image_path) {
          setThumbnail(post.images[0]?.image_path);
        }
      } catch (err) {
        console.error("ERROR:", err);
      }
    };

    fetchPosts();
  }, []);

  // VIEW POST
  const viewPost = (event: React.MouseEvent<HTMLDivElement>) => {
    const post = event.currentTarget;
    const postId = post.id;

    navigate("/view-post", { state: postId });
  }

  useEffect(() => {
    console.log("USER POST:", userPost);
  }, [userPost]);
  useEffect(() => {
    console.log("THUMBNAIL:", thumbnail);
    setImagePath(`http://127.0.0.1:5000/api/${thumbnail}`);
  }, [thumbnail]);
  useEffect(() => {
    console.log("IMAGE PATH:", imagePath);
  }, [imagePath]);


  return (
    <div className="post-modal" onClick={viewPost} id={String(userPost?.id)}>
      <div className="post-title-wrap">
        <p className="post-title">{userPost?.recipe_name}</p>
      </div>
      {userPost?.images.length > 0 && (
        <img
          src={imagePath}
          alt="Recipe thumbnail"
          width={250}
          height={250}
          className="post-thumbnail"
        />
      )}
      <div className="post-author-wrap">
        <p className="post-author">By: {userPost?.author_username}</p>
      </div>
    </div>
  );
}

export default RecipePost;
