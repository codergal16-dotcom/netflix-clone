const myName = "Zee";
let favoriteNumber = 7;

function greetUser(name) {
  console.log("welcome back, " + name + "!");
}
greetUser(myName);

const heroTitle = document.querySelector(".hero h2");
console.log(heroTitle);
heroTitle.textContent = "The Witcher";

const firstNavItem = document.querySelector("nav li");
firstNavItem.addEventListener("click", function () {
  alert("Home clicked!");
});

const allPosters = document.querySelectorAll(".poster-list img");

let myList = JSON.parse(localStorage.getItem("myList")) || [];

allPosters.forEach(function (poster) {
  poster.addEventListener("click", function () {
    poster.classList.toggle("added");
    console.log("Clicked:", poster.alt);
    myList.push(poster.alt);
    localStorage.setItem("myList", JSON.stringify(myList));
    console.log("myList is now:", myList);
  });
});
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
  const searchTerm = searchInput.value.toLowerCase();

  allPosters.forEach(function (poster) {
    const posterName = poster.alt.toLowerCase();

    if (posterName.includes(searchTerm)) {
      poster.style.display = "block";
    } else {
      poster.style.display = "none";
    }
  });
});
const apiKey = "1308a0f57bd17aef23f794d1de3d71ca";
const url = "https://api.themoviedb.org/3/movie/popular?api_key=" + apiKey;
const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

fetch(url)
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    const movies = data.results;
    const featuredMovie = movies[0];

    const heroEl = document.querySelector(".hero");
    const heroTitleEl = document.querySelector(".hero h2");
    const heroDescEl = document.querySelector(".hero p");

    heroTitleEl.textContent = featuredMovie.title;
    heroDescEl.textContent = featuredMovie.overview;
    heroEl.style.backgroundImage =
      "linear-gradient(to top, #141414, transparent), linear-gradient(to right, rgba(0,0,0,0.8), transparent), url(" +
      imageBaseUrl + featuredMovie.backdrop_path + ")";
    heroEl.style.backgroundSize = "cover";
    heroEl.style.backgroundPosition = "center";

    const posterListItems = document.querySelectorAll(".poster-list li");
    posterListItems.forEach(function (li, index) {
      const movie = movies[index];
      const img = li.querySelector("img");
      img.src = imageBaseUrl + movie.poster_path;
      img.alt = movie.title;
    });
  });
  fetch(url)
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    // ...all your existing hero + poster code stays exactly as is...
  })
  .catch(function (error) {
    console.log("Something went wrong fetching movies:", error);
  });