// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Start coding here...


const topRated = movies.filter(movie => movie.rating >= 8);
console.log("TOP RATED MOVIES:");
topRated.forEach(movie => console.log(`${movie.title} - ${movie.rating}`));

const formattedTitles = topRated.map(
  movie => `${movie.title} (${movie.genre}) - ${movie.rating} ⭐`
);
console.log("\nFORMATTED MOVIE TITLES:");
formattedTitles.forEach(title => console.log(title));

const recommend = (movie, minRating = 8) => movie.rating >= minRating;

console.log("\nRECOMMENDED MOVIES:");
movies.forEach(movie => {
  if (recommend(movie)) {
    console.log(`${movie.title} is recommended.`);
  }
});
