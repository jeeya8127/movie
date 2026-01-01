import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

def recommend_movies(user_vector, movie_vectors, top_n=5):
    """
    user_vector: list[int]
    movie_vectors: 2D numpy array
    top_n: number of recommendations
    """

    user_vector = np.array(user_vector).reshape(1, -1)

    similarities = cosine_similarity(user_vector, movie_vectors)[0]

    top_indices = similarities.argsort()[-top_n:][::-1]

    return top_indices.tolist()
