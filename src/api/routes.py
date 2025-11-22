"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from flask_jwt_extended import create_access_token, JWTManager, get_jwt_identity, jwt_required


api = Blueprint('api', __name__)
# api.config["JWT_SECRET_KEY"] = "STUFF"

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello!☠️"
    }

    return jsonify(response_body), 200

@api.route('/login', methods=["POST"])
def handle_logins():
    body = request.json
    email = body["email"]
    password = body["password"]
    if email is None or password is None:
            return jsonify(dict(messag='missing credentials...')), 400
    user=User.query.filter_by(email=email, password=password).first()
    if user is None: 
        return jsonify(dict(messag='invalid credentials...')), 400
    access_token = create_access_token(identity=str(user.id))
    return jsonify({
         "user": user.serialize(),
         "token": access_token
         })

@api.route('/sign_up', methods=["POST"])
def handle_sign_up():
    body = request.json
    email = body["email"]
    password = body["password"]
    if email is None or password is None:
         return jsonify(dict(message='missing credentials...')), 400
    user=User() 
    user.email = email
    user.password = password
    user.is_active = True
    db.session.add(user)
    db.session.commit()
    return jsonify("user succesfully created"), 201

@api.route('/private', methods=["GET"])
@jwt_required()
def handle_private():
    print(request.headers["Authorization"])
    user_id = get_jwt_identity()
    user=User.query.get(user_id)
    return jsonify({
         "user": user.serialize()
    })