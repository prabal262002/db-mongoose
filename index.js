const { initializeDataBase } = require("./db/db.connect");
// const fs = require("fs");
const Movie = require("./models/movie.models");
const Profile = require("./models/twitter.models");
const { title } = require("process");
const { log } = require("console");

initializeDataBase();

const singleMovieData = {
  title: "Inception",
  releaseYear: 2010,
  director: "Christopher Nolan",
  actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
  genre: ["Sci-Fi", "Action", "Thriller"],
  language: "English",
  country: "USA",
  rating: 8.8,
  plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
  awards: "Won 4 Oscars",
  posterUrl: "https://example.com/inception-poster.jpg",
  trailerUrl: "https://example.com/inception-trailer.mp4"
};

async function createMovie( singleMovieData ){
    try{
        const movie = new Movie(singleMovieData);
        const saveMovie = await movie.save();
        console.log(saveMovie);
    } catch(error){
        throw error;
    }
}

createMovie(singleMovieData);



// let jsonData = fs.readFileSync('movies.json', 'utf-8');
// const moviesData = JSON.parse(jsonData);

// jsonData = fs.readFileSync('profiles.json', 'utf-8');
// const profilesData = JSON.parse(jsonData);



/*
function seedData(){
    try{
        for (const movie of moviesData){
            const newMovie = new Movie({
                title: movie.title,
                releaseYear: movie.releaseYear,
                director: movie.director,
                actors: movie.actors,
                genre: movie.genre,
                language: movie.language,
                country: movie.country,
                rating: movie.rating,
                plot: movie.plot,
                awards: movie.awards,
                posterUrl: movie.posterUrl,
                trailerUrl: movie.trailerUrl
            });
            // console.log(newMovie.title);
            newMovie.save();
            
        }
        for (const profile of profilesData){
            const newProfile =  new Profile({
                profilePicUrl: profile.profilePicUrl,
                fullName: profile.fullName,
                userName: profile.userName,
                bio: profile.bio,
                companyName: profile.companyName,
                city: profile.location,
                portfolioLink: profile.portfolioUrl,
                followers: profile.followerCount,
                following: profile.followingCount,   
            });
            log("yo - ", newProfile.fullName);
            newProfile.save();
        }
    }catch(error){
        log("Error seeding the data..", error);     
    }
}
seedData();
*/