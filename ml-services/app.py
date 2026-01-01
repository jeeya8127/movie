from flask import Flask, request, jsonify
import numpy as np
from recommender import recommend_movies

app = Flask(__name__)

# Dummy movie feature matrix
# Each row = movie
# Columns = genres/features
movie_vectors = np.array([
    [5, 4, 1, 0, 0],  # Movie 0 (Sci-Fi heavy)
    [4, 5, 2, 1, 0],  # Movie 1
    [1, 0, 5, 4, 2],  # Movie 2 (Drama/Romance)
    [0, 1, 4, 5, 3],  # Movie 3
    [5, 3, 0, 0, 1],  # Movie 4
    [4, 4, 1, 0, 0],  # Movie 5
    [0, 0, 5, 4, 4],  # Movie 6
    [5, 5, 0, 0, 0],  # Movie 7
    [3, 2, 4, 3, 1],  # Movie 8
    [4, 1, 0, 0, 5]   # Movie 9
])

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.get_json()

    if "user_vector" not in data:
        return jsonify({"error": "user_vector missing"}), 400

    user_vector = data["user_vector"]

    recommendations = recommend_movies(user_vector, movie_vectors)

    return jsonify(recommendations)

if __name__ == "__main__":
    app.run(port=5001, debug=True)
