import os
from flask import Flask, Blueprint, request, flash, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.orm import relationship
from sqlalchemy import ForeignKey
from flask_restful import Resource, Api, reqparse, fields, marshal_with, abort
from extensions import db
from werkzeug.utils import secure_filename 

# ALLOWED_EXTENSIONS = {'txt', 'pdf', 'png', 'jpg', 'jpeg', 'gif'}
# UPLOAD_FOLDER = 'C:/Users/cdrSp/OneDrive/Desktop/DMD-4075/DMD-4075/backend/flask-app/uploads'
# app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# def allowed_file(filename):
#     return '.' in filename and \
#         filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

class RecipeModel(db.Model):
    """Models the custom recipe features"""
    id = db.Column(db.Integer, primary_key = True)
    recipe_name = db.Column(db.String(80), nullable = False)
    ingredients = db.Column(db.JSON, nullable = False)
    instructions = db.Column(db.JSON, nullable = False)
    allergens = db.Column(db.JSON)
    categories = db.Column(db.JSON)
    dietary_tags = db.Column(db.JSON)
    description = db.Column(db.String(500))
    author_id = db.Column(db.Integer, nullable = False)
    author_username = db.Column(db.String(80), nullable = False)
    images = relationship(
        "RecipeImage", 
        primaryjoin="RecipeModel.id == RecipeImage.recipe_id",
        foreign_keys="[RecipeImage.recipe_id]"
    )

    def __repr__(self):
        return f"Recipe(recipe_name = {self.recipe_name}, ingredients = {self.ingredients}, instructions = {self.instructions}, allergens = {self.allergens}, categories = {self.categories}, dietary_tags = {self.dietary_tags}, description = {self.description})"

class RecipeImage(db.Model):
    """Models the image feature of recipe posts"""
    id = db.Column(db.Integer, primary_key = True)
    recipe_id = db.Column(db.Integer, db.ForeignKey('recipe_model.id'), nullable = False)
    image_path = db.Column(db.String(100), nullable = False, unique = True)
    name = db.Column(db.Text, nullable=False)
    mimetype = db.Column(db.Text, nullable=False)


recipe_args = reqparse.RequestParser()
recipe_args.add_argument("recipe_name", type = str, required = True, help = "Recipe name cannot be blank")
recipe_args.add_argument("ingredients", type = list, required = True, help = "Ingredients cannot be blank")
recipe_args.add_argument("instructions", type = list, required = True, help = "Instructions cannot be blank")
recipe_args.add_argument("allergens", type = list, required = False)
recipe_args.add_argument("categories", type = list, required = False)
recipe_args.add_argument("dietary_tags", type = list, required = False)
recipe_args.add_argument("description", type = str, required = False)
recipe_args.add_argument("author_id", type = int, required = True, help = "Author ID cannot be blank")
recipe_args.add_argument("author_username", type = str, required = True, help = "Author username cannot be blank")

imageFields = {
    "id": fields.Integer,
    "recipe_id": fields.Integer,
    "image_path": fields.String
}

recipeFields = {
    "id": fields.Integer,
    "recipe_name": fields.String,
    "ingredients": fields.Raw,
    "instructions": fields.Raw,
    "allergens": fields.Raw,
    "categories": fields.Raw,
    "dietary_tags": fields.Raw,
    "description": fields.String,
    "author_id": fields.Integer,
    "author_username": fields.String,
    "images": fields.List(fields.Nested(imageFields))
}

class Recipes(Resource):
    @marshal_with(recipeFields)
    def get(self):
        recipes = RecipeModel.query.all()
        return recipes

    @marshal_with(recipeFields)
    def post(self):
        data = request.get_json()
        if not data:
            return {"error": "Invalid JSON"}, 400
        args = recipe_args.parse_args()
        recipe = RecipeModel(recipe_name = args["recipe_name"], ingredients = data["ingredients"], instructions = data["instructions"], allergens = data["allergens"], categories = data["categories"], dietary_tags = data["dietary_tags"], author_id = args["author_id"], author_username = args["author_username"], description = args["description"])
        db.session.add(recipe)
        db.session.commit()
        return recipe, 201

    # @app.route("/upload", methods=["POST"])
    # def upload_img():
    #     pics = request.files.getlist("pics")
    #     if not pics:
    #         return "Image(s) not uploaded to recipe"
    #     for pic in pics:
    #         filename = secure_filename(pic.filename)
    #         if pic.filename == '':
    #             print('No selected file')
    #             return redirect(request.url)
    #         if pic and allowed_file(pic.filename):
    #             filename = secure_filename(pic.filename)
    #             pic.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
    #         mimetype = pic.mimetype
    #         img = RecipeImage(image_path=f"uploads/{filename}", mimetype=mimetype, name=filename, recipe_id=recipe.id)
    #         db.session.add(img)
    #     db.session.commit()
    #     return "Image(s) uploaded", 201


class Recipe(Resource):
    @marshal_with(recipeFields)
    def get(self, id):
        """Retrieve a single recipe from the database"""
        recipe = RecipeModel.query.filter_by(id = id).first()
        if not recipe:
            abort(404, "Recipe not found")
        return recipe
    @marshal_with(recipeFields)
    def patch(self, id):
        """Edit a single recipe from the database"""
        args = recipe_args.parse_args()
        recipe = RecipeModel.query.filter_by(id = id).first()
        if not recipe:
            abort(404, "Recipe not found")
        recipe.recipe_name = args["recipe_name"]
        recipe.ingredients = args["ingredients"]
        recipe.instructions = args["instructions"]
        db.session.commit()
        return recipe
    @marshal_with(recipeFields)
    def delete(self, id):
        """Delete a single recipe from the database"""
        recipe = RecipeModel.query.filter_by(id = id).first()
        if not recipe:
            abort(404, "Recipe not found")
        db.session.delete(recipe)
        db.session.commit()
        recipes = RecipeModel.query.all()
        return recipes, 204
