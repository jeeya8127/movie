function ReviewCard({ review }) {
  return (
    <div>
      <h3>{review.movie}</h3>
      <p>{review.text}</p>
      <p>⭐ {review.rating}</p>
    </div>
  );
}

export default ReviewCard;
