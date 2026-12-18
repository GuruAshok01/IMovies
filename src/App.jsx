import MyBookings from "./MyBookings.jsx";
import { useState, useEffect } from "react"
import "./App.css";
import Auth from "./assets/Auth.jsx";
import Ticket from"./Ticket.jsx";
const movies = [
  { id: 1, name: "Pushpa 2", genre: "Action", rating: "8.5", price: 180, color: "red", emoji: "🔥", language: "Telugu",poster: "https://images.ottplay.com/images/pushpa-2-1712495363.jpg?impolicy=ottplay-202501_high&width=600", },
  { id: 2, name: "Kalki 2898 AD", genre: "Sci-Fi", rating: "8.2", price: 200, color: "purple", emoji: "🚀", language: "Telugu",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyyAKD61ns0O_mIdci5eROpFcqFnWnSgSsg3pXYOv0Ag&s=10", },
  { id: 3, name: "Devara", genre: "Action", rating: "7.9", price: 180, color: "blue", emoji: "🌊", language: "Telugu",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN3vzETUJwAt0cXEPO-HYbbj-s_u4hoZonI3i898Qgzg&s=10", },
  { id: 4, name: "Salaar", genre: "Action", rating: "8.1", price: 190, color: "orange", emoji: "⚔️", language: "Telugu" ,poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxnl76YU-f7xzp8AKT9PdbUgbosL5AHKs1YhZSDOnVUQ&s=10",},
  { id: 5, name: "Animal", genre: "Drama", rating: "7.8", price: 170, color: "dark", emoji: "🐺", language: "Hindi", poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNG_oxDFlqVDu-I1ATFSR0nOfyyLYGjWmPRX5xAcxDGw&s=10",},
  { id: 6, name: "Interstellar", genre: "Sci-Fi", rating: "8.7", price: 220, color: "space", emoji: "🌌", language: "English",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-51aRJ1JrlVdG8H4H5706K4fg_la-WQI-AlQF_3zW2g&s", },
  { id: 7, name: "OG", genre: "Action", rating: "8.0",language:"Telugu", price: 200, color: "red", emoji: "🔥",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCZH30u0kmit4yFBIGp1-L9l-D4RvoLitdsb8REcD89Q&s=10", },
  { id: 8, name: "Game Changer", genre: "Action", rating: "7.5",language:"Telugu",price: 180, color: "blue", emoji: "🎬",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4TQWVUBe-sR-HKfQjDv1lNINtGaR64xh-nK8QC9GwSA&s=10", },
  { id: 9, name: "Hanu-Man", genre: "Fantasy", rating: "8.0", language:"Telugu",price: 160, color: "orange", emoji: "⚡" ,poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv5OREre_W7MSQqBZMGRvvL_64nmczPbVzabmnj9FBXA&s=10",},
  { id: 10, name: "Saripodhaa Sanivaaram", genre: "Action", rating: "7.8",language:"Telugu", price: 180, color: "dark", emoji: "🌙",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4GOkw8h8C8Iau2U7WRL5-SxiCYkFbCTOppcgkxj7qA&s=10", },
  { id: 11, name: "Lucky Baskhar", genre: "Drama", rating: "8.0", language:"Telugu",rice: 170, color: "gold", emoji: "💰",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSJ6GtLZreK9D2S60f1pk5N0UvcBg9-y6glpHRkI4a4w&s=10", },

  { id: 12, name: "Jawan", genre: "Action", rating: "7.8", language:"Hindi",price: 200, color: "red", emoji: "💥" ,poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQonmnxPNU2XLa12H7n37ilkMYbEQV67Tgy0dXfiLayqg&s=10",},
  { id: 13, name: "Pathaan", genre: "Action", rating: "7.6",language: "Hindi",price: 190, color: "blue", emoji: "🕶️",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIcOZCnFXrNlZszzBXr1jJkQyEEM-nG8iWElQ6P9ANoA&s=10", },
  { id: 14, name: "Stree 2", genre: "Horror", rating: "7.5",language: "Hindi", price: 180, color: "purple", emoji: "👻" ,poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBH35YvzDudW1Baf7JTiInOOdzzsqpafWuDjfJGhJOvA&s=10"},
  { id: 15, name: "12th Fail", genre: "Drama", rating: "8.8",language: "Hindi,Telugu", price: 150, color: "orange", emoji: "🎓",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeO8kppYXDJTmCMPdnxXedcYJjdvcJjznRLPnMC27sqw&s=10", },
  { id: 16, name: "Brahmastra", genre: "Fantasy", rating: "7.0",language: "Hindi", price: 190, color: "space", emoji: "✨",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3V9mfyytGiY40SOhMGqoFfPrJXPhH9MH2HztPcQAqKw&s=10", },

  { id: 17, name: "Leo", genre: "Action", rating: "7.5", price: 190, color: "red", emoji: "🦁",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLtE9br4vhwtM-Ive8Pd03YE-VkKKahjDZtyvXV76StA&s=10", },
  { id: 18, name: "Jailer", genre: "Action", rating: "7.5",language: "Tamil", price: 180, color: "dark", emoji: "🔫",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL2xssFhRaJiNj6tODaMzDKZyt9o8PaRTMWUe64BsgUQ&s=10", },
  { id: 19, name: "Vikram", genre: "Thriller", rating: "8.3",language: "Tamil", price: 180, color: "blue", emoji: "🎯",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPxS9RSMjAf7E7UFcL6cPowEiyoI2RXXuXKO875lkeSg&s=10", },
  { id: 20, name: "Amaran", genre: "Drama", rating: "8.1",language: "Tamil", price: 170, color: "green", emoji: "🪖" ,poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvt8AsMjifoJrEx-vlx4yuu4ohz9D9iGMiq4WotYx45g&s=10",},
  { id: 21, name: "Ponniyin Selvan", genre: "Historical", rating: "7.6", language: "Hindi",price: 180, color: "gold", emoji: "👑",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNegW8ahfsrjj1Ah70jACnnJBBo2dKJgvNshL4--7CyQ&s=10", },

  { id: 22, name: "Avatar 2", genre: "Sci-Fi", rating: "7.5", price: 220, color: "blue", emoji: "🌊",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVguz5RLOk16Jbh5_NkpydA2GpPu9E0CbA84wR34CroA&s=10",},
  { id: 23, name: "Oppenheimer", genre: "Drama", rating: "8.3", language: "English",price: 200, color: "dark", emoji: "💣",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp-njqXs17C2HcsOtaqECu7iIlixdJZMU9ReeQttR7Kg&s=10", },
  { id: 24, name: "Dune 2", genre: "Sci-Fi", rating: "8.5", language: "English",price: 220, color: "orange", emoji: "🏜️",poster:"data:image/jpeg;base64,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", },
  { id: 25, name: "Avengers Endgame", genre: "Action", rating: "8.4", language: "English",price: 220, color: "red", emoji: "🦸" ,poster:"data:image/jpeg;base64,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",},
  { id: 26, name: "The Batman", genre: "Action", rating: "7.8", price: 190, color: "dark", emoji: "🦇",poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-ZnqwQwjLGxD6fbEJHXbqOaqSSY7HE9fKtgOhL0elOg&s=10", }
];

function App() {
  const [showAuth, setShowAuth] = useState(false);
const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [language, setLanguage] = useState("All");
  const [selectedTheatre, setSelectedTheatre] = useState("");
const [selectedDate, setSelectedDate] = useState("");
const [selectedShowTime, setSelectedShowTime] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showMyBookings, setShowMyBookings] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [booked, setBooked] = useState(false);
  const [ticket,setTicket] =useState(null);
  useEffect(() => {
  if (!selectedMovie) return;

  fetch("http://localhost:5000/api/bookings")
    .then((res) => res.json())
    .then((data) => {
      const seats = data
        .filter((booking) => booking.movie === selectedMovie.name)
        .flatMap((booking) => booking.seats);

      setBookedSeats(seats);
    })
    .catch((error) => console.log(error));
}, [selectedMovie]);
  const categories = ["All", "Action", "Sci-Fi", "Drama"];

  const filteredMovies = movies.filter((movie) =>
  movie.name.toLowerCase().includes(search.toLowerCase()) &&
  (category === "All" || movie.genre === category) &&
  (language === "All" || movie.language === language)
);

  function toggleSeat(seat) {
    setSelectedSeats((previous) =>
      previous.includes(seat)
        ? previous.filter((s) => s !== seat)
        : [...previous, seat]
    );
  }

 async function openBooking(movie) {
  setSelectedMovie(movie);
  setSelectedSeats([]);
  setBooked(false);

  try {
    const response = await fetch(
      "http://localhost:5000/api/bookings"
    );

    const data = await response.json();

    const seats = data
      .filter((booking) => booking.movie === movie.name)
      .flatMap((booking) => booking.seats);

    setBookedSeats(seats);
  } catch (error) {
    console.log("Seat refresh error:", error);
    alert("Unable to refresh seats. Check backend.");
  }
}
async function confirmBooking() {
  if (!user) {
    alert("Please login first!");
    setShowAuth(true);
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userEmail: user.email,
        movie: selectedMovie.name,
        seats: selectedSeats,
        theatre: selectedTheatre,
date: selectedDate,
showTime: selectedShowTime,
        totalAmount: selectedSeats.length * selectedMovie.price
      })
    });

    const data = await response.json();

if (response.ok) {
  setBookedSeats((previous) => [
    ...new Set([...previous, ...selectedSeats])
  ]);
setTicket(data.booking);  
setBooked(true);
alert("Booking comfirmed successfully!");
} else {
  alert(data.message);
}
  } catch (error) {
    alert("Booking failed. Check backend server.");
  }
}
return (
<>
      {showMyBookings ? (
        <div>
          <button onClick={() => setShowMyBookings(false)}>
            Back to Home
          </button>

          <MyBookings user={user} />
        </div>
      ) : (
        <div className="app">
           <header className="navbar">
             <a className="logo" href="#">I<span>MOVIES</span></a>
             <nav>
               <a href="#home">Home</a>
               <a href="#movies">Movies</a>
               <a href="#about">About</a>
             </nav>
             {user ? (
  <>
    <button
      className="login-btn"
      onClick={() =>
        alert(`Name: ${user.name}\nEmail: ${user.email}`)
      }
    >
      My Profile
    </button>

    <button
      className="nav-btn"
      onClick={() => {
        setUser(null);
        setShowMyBookings(false);
        alert("Logged out successfully!");
      }}
    >
      Logout
    </button>
  </>
) : (
  <button
    className="login-btn"
    onClick={() => setShowAuth(true)}
  >
    Login / Sign Up
  </button>
)}
<button
  className="nav-btn"
  onClick={() => setShowMyBookings(true)}
>
  My Bookings
</button>
</header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tag">YOUR CINEMA EXPERIENCE</span>
           <h1 className="hero-title">
  Movies are better<br />
  on the <span>BIG SCREEN.</span>
</h1>
            <p>Discover movies, choose your seats and book your tickets with IMovies.</p>
            <a className="primary-btn" href="#movies">Explore Movies →</a>
          </div>
          <div className="hero-art">
            <div className="hero-circle">🎬</div>
            <div className="hero-caption">YOUR NEXT MOVIE NIGHT STARTS HERE</div>
          </div>
        </section>

        <section className="movies-section" id="movies">
          <div className="section-heading">
            <div>
              <span className="tag">NOW SHOWING</span>
              <h2>Popular Movies</h2>
            </div>
            <input
              className="search"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filters">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter active" : "filter"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
            {["All", "Telugu", "Hindi", "Tamil", "English"].map((item) => (
  <button
    key={item}
    className={language === item ? "filter active" : "filter"}
    onClick={() => setLanguage(item)}
  >
    {item}
  </button>
))}
          </div>

          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                <div className={`poster ${movie.color}`}>
                  {movie.poster && (
  <img
    src={movie.poster}
    alt={movie.name}
    className="movie-poster"
  />
)}
                  <span className="poster-title">{movie.name}</span>
                  <span className="poster-language">{movie.language}</span>
                  <span className="rating">★ {movie.rating}</span>
                </div>
                <div className="movie-info">
                  <h3>{movie.name}</h3>
                  <p>{movie.genre} · {movie.language}</p>
                  <div className="movie-bottom">
                    <strong>₹{movie.price}</strong>
                    <button onClick={() => openBooking(movie)}>Book Now</button>
                  </div>
                </div>
              </article>
            ))}
            {filteredMovies.length === 0 && <p>No movies found.</p>}
          </div>
        </section>

        <section className="features" id="about">
          <div><span>🎟️</span><h3>Easy Booking</h3><p>Book your favourite movie tickets easily.</p></div>
          <div><span>💺</span><h3>Choose Your Seats</h3><p>Select your preferred seats.</p></div>
          <div><span>🍿</span><h3>Enjoy Cinema</h3><p>Enjoy your movie experience.</p></div>
        </section>
      </main>

      <footer>
        <h2>IMOVIES</h2>
        <p>Your movie. Your seat. Your experience.</p>
        <small>© 2026 IMovies. College Project.</small>
      </footer>

      {selectedMovie && (
        <div className="modal-backdrop" onClick={() => setSelectedMovie(null)}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedMovie(null)}>×</button>
            {booked ? (
             <Ticket
  booking={ticket}
  onClose={() => {
    setBooked(false);
    setTicket(null);
    setSelectedMovie(null);
    setSelectedSeats([]);
  }}
/>
            ) : (
              <>
                <span className="tag">TICKET BOOKING</span>
                <h2 className="booking-movie-title">{selectedMovie.name}</h2>
                <p>Select your seats below</p>
                <div className="booking-options">
  <label>Select Theatre</label>
  <select
  value={selectedTheatre}
  onChange={(e) => setSelectedTheatre(e.target.value)}
>
    <option value="" disabled>Choose Theatre</option>
    <option>INOX Cinemas</option>
    <option>PVR Cinemas</option>
    <option>Asian Cinemas</option>
    <option>SVC Cinemas</option>
  </select>
</div>
<div className="booking-options">
  <label>Select Movie Date</label>
 <input
  type="date"
  min={new Date().toISOString().split("T")[0]}
  value={selectedDate}
  onChange={(e) => setSelectedDate(e.target.value)}
/>
</div>
<div className="booking-options">
  <label>Select Show Time</label>
  <select
    value={selectedShowTime}
    onChange={(e) => setSelectedShowTime(e.target.value)}
  >
    <option value="" disabled>Choose Show Time</option>
    <option>10:00 AM</option>
    <option>1:30 PM</option>
    <option>4:30 PM</option>
    <option>7:30 PM</option>
    <option>10:30 PM</option>
  </select>
</div>
                <div className="screen">SCREEN THIS WAY</div>
              <div className="seat-categories">
  {[
  { name: "SILVER", start: 0, count: 30, price: 160 },
  { name: "GOLD", start: 30, count: 20, price: 220 },
  { name: "PLATINUM", start: 50, count: 10, price: 300 }
].map((section) => (
    <div className="seat-section" key={section.name}>
      <div className="seat-category-heading">
        <h3>{section.name}</h3>
        <span>₹{section.price}</span>
      </div>

      <div className={`seat-grid ${section.name.toLowerCase()}-grid`}>
        {Array.from({ length: section.count }, (_, j) => {
          const i = section.start + j;
          const seat = `A${i + 1}`;
          const isSelected = selectedSeats.includes(seat);
          const isBooked = bookedSeats.includes(seat);

          return (
            <button
              key={seat}
              className={`seat ${section.name.toLowerCase()} ${
                isBooked ? "booked" : isSelected ? "selected" : ""
              }`}
              disabled={isBooked}
              onClick={() => !isBooked && toggleSeat(seat)}
            >
              {seat}
            </button>
          );
        })}
      </div>
    </div>
  ))}
</div>
                <div className="seat-legend">🟩 Selected　⬛ Available</div>
                <div className="total">
                  <strong>{selectedSeats.length} seats</strong>
<strong>
 {selectedSeats.reduce((total, seat) => {
  const seatNumber = Number(seat.slice(1));

  const price =
    seatNumber <= 30 ? 160 :
    seatNumber <= 50 ? 220 :
    300;

  return total + price;
}, 0)}
</strong>
                </div>
                <button
                  className="confirm-btn"
                  disabled={selectedSeats.length === 0}
                  onClick={confirmBooking}
                >
                  Confirm Booking
                </button>
                </>
            )}
          </div>
        </div>
      )}
      {showAuth && (
  <Auth
    onLogin={(loggedInUser) => {
      setUser(loggedInUser);
      setShowAuth(false);
    }}
    onClose={() => setShowAuth(false)}
  />
)}
    </div>
      )}
    </>
  );
}
export default App;