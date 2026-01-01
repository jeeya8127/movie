import ReviewCard from "../components/reviewCard";

function Feed() {
  const reviews = [
    { movie: "Inception", text: "Amazing movie", rating: 5 },
    { movie: "Interstellar", text: "Emotional sci-fi", rating: 4.5 }
  ];

  return (
    <>
      <h2>Movie Reviews</h2>
      {reviews.map((r,i)=><ReviewCard key={i} review={r}/>)}
    </>
  );
}

export default Feed;
