// Define the Movie class

  // title, cast, description, rating

  // Method to update the rating of the movie

  // Method to display the movie's information


// Test your implementation

// Display the initial information of the movie

// Update the rating of the movie

// Display the updated information of the movie


// define the movie class
class  Movie {
  //contructor to crete da movie
  constructor(title, cast, description, rating) {
    this._title = title;
    this._cast = cast;
    this._description = description;
    this._rating = rating;
  }

  //method to update da rating
  updateRating(newRating) {
    this._rating = newRating;
  }

  //method to show movie info
  displayInfo() {
    const movieDiv = document.getElementById("movie-info");

    movieDiv.innerHTML += `
    <h2>${this._title}</h2>
    <p><strong>Cast:</strong> ${this._cast.join(", ")}</p>
    <p><strong>Description:</strong> ${this._description}</p>
    <p><strong>Rating:</strong> ${this._rating}</p>
    <hr>
    `;
  }
}

//Test

//Waves
const waves = new Movie(
  "Waves",
  ["Kelvin Harrison Jr.", "Taylor Russell", "Alexa Demie"],
  "A family in crisis navigates love, loss, and forgiveness.",
  9
); 

//initial info
waves.displayInfo();

//Array and movie
const movies = [];
movies.push(waves);

//Function to update a movie rating by title
function updateMovieRating(title, newRating) {
  for (let i = 0; i < movies.length; i++) {
    if (movies[i]._title === title) {
      movies[i].updateRating(newRating);
      movies[i].displayInfo(); //show updated info
    }
  }
}

updateMovieRating("Waves", 10);