import os
from flask import Flask, redirect, request, send_from_directory
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_restful import Resource, Api, reqparse, fields, marshal_with, marshal, abort
from werkzeug.utils import secure_filename
from extensions import db
from recipe import Recipe, Recipes, RecipeImage, RecipeModel

app = Flask(__name__)
CORS(app, resources = {
    r"/api/recipes": {"origins": "http://localhost:5173"},
    r"/api/recipes/[0-9]+": {"origins": "http://localhost:5173"},
    r"/api/upload": {"origins": "http://localhost:5173"}
})
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
api = Api(app)
db.init_app(app)

class UserModel(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    name = db.Column(db.String(80), unique = True, nullable = False)
    email = db.Column(db.String(80), unique = True, nullable = False)

    def __repr__(self):
        return f"User(name = {self.name}, email = {self.email})"

user_args = reqparse.RequestParser()
user_args.add_argument('name', type = str, required = True, help = "Name cannot be blank")
user_args.add_argument('email', type = str, required = True, help = "Email cannot be blank")

userFields = {
    "id": fields.Integer,
    "name": fields.String,
    "email": fields.String
}

class Users(Resource):
    @marshal_with(userFields)
    def get(self):
        users = UserModel.query.all()
        return users

    @marshal_with(userFields)
    def post(self):
        args = user_args.parse_args()
        user = UserModel(name = args["name"], email=args["email"])
        db.session.add(user)
        db.session.commit()
        users = UserModel.query.all()
        return users, 201

class User(Resource):
    @marshal_with(userFields)
    def get(self, id):
        user = UserModel.query.filter_by(id = id).first()
        if not user:
            abort(404, "User not found")
        return user
    @marshal_with(userFields)
    def patch(self, id):
        args = user_args.parse_args()
        user = UserModel.query.filter_by(id = id).first()
        if not user:
            abort(404, "User not found")
        user.name = args["name"]
        user.email = args["email"]
        db.session.commit()
        return user
    @marshal_with(userFields)
    def delete(self, id):
        user = UserModel.query.filter_by(id = id).first()
        if not user:
            abort(404, "User not found")
        db.session.delete(user)
        db.session.commit()
        users = UserModel.query.all()
        return users, 204

### IMAGE POSTING API
ALLOWED_EXTENSIONS = {'txt', 'pdf', 'png', 'jpg', 'jpeg', 'gif', 'avif'}
UPLOAD_FOLDER = 'C:/Users/cdrSp/OneDrive/Desktop/DMD-4075/backend/flask-app/uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

imageFields = {
    "id": fields.Integer,
    "recipe_id": fields.Integer,
    "image_path": fields.String
}

def allowed_file(filename):
    return '.' in filename and \
        filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route("/api/upload", methods=["POST"])
def upload_img():
    print(request.files)
    print(request.form)
    image_list = []
    pics = request.files.getlist("pics")
    recipe_id = request.form.get("recipe_id", type=int)
    if not pics:
        return {"images": []}, 200
    if not recipe_id:
        return {"ERROR": "Missing recipe ID"}, 400
    recipe = RecipeModel.query.get(recipe_id)
    if not recipe:
        return {"ERROR": "Missing recipe"}, 400
    for pic in pics:
        if pic.filename == '':
            print('No selected file')
            return {"ERROR": "Empty filename"}, 400
        filename = secure_filename(pic.filename)
        if pic and allowed_file(pic.filename):
            pic.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
        else:
            continue
        mimetype = pic.mimetype
        img = RecipeImage(image_path=f"uploads/{filename}", mimetype=mimetype, name=filename, recipe_id=recipe_id)
        image_list.append(img)
        db.session.add(img)
    if not image_list:
        return {"ERROR": "No valid images uploaded"}, 400
    db.session.commit()
    return marshal(image_list, imageFields), 201

@app.route('/api/uploads/<path:filename>')
def download_file(filename):
    # 'uploads' is the directory name relative to the app root
    try:
        return send_from_directory('uploads', filename, as_attachment=True)
    except FileNotFoundError:
        abort(404)

api.add_resource(Users, "/api/users")
api.add_resource(User, "/api/users/<int:id>")
api.add_resource(Recipes, "/api/recipes")
api.add_resource(Recipe, "/api/recipes/<int:id>")

@app.route('/')
def home():
    return '<h1>Hello World</h1>'

if __name__ == '__main__':
    app.run(debug = True)
    