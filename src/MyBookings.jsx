import { useEffect, useState } from "react";

function MyBookings({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) {
      setBookings([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    fetch("http://localhost:5000/api/bookings")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load bookings");
        return res.json();
      })
      .then((data) => {
        const myBookings = data.filter(
          (booking) => booking.userEmail === user.email
        );
        setBookings(myBookings);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, [user]);

  async function cancelBooking(bookingId) {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            userEmail: user.email
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setBookings((previous) =>
          previous.filter((booking) => booking._id !== bookingId)
        );

        alert("Booking cancelled successfully!");
      } else {
        alert(data.message || "Cancellation failed");
      }
    } catch (error) {
      alert("Cannot connect to backend server");
    }
  }

  if (loading) return <h2>Loading bookings...</h2>;

  return (
    <div className="my-bookings">
      <h1>My Bookings</h1>

      {!user ? (
        <p>Please login to view your bookings.</p>
      ) : bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((booking) => (
         <div className="booking-card" key={booking._id}>
  <div className="ticket-header">
    <span>🎬 IMOVIES</span>
    <span className="ticket-status">BOOKED</span>
  </div>

  <h2>{booking.movie}</h2>

  <div className="ticket-details">
    <div>
      <small>SEATS</small>
      <strong>{booking.seats.join(", ")}</strong>
    </div>

    <div>
      <small>TOTAL AMOUNT</small>
      <strong>₹{booking.totalAmount}</strong>
    </div>

    <div>
      <small>BOOKING DATE</small>
      <strong>
        {new Date(booking.bookingDate).toLocaleString()}
      </strong>
    </div>
  </div>

  <div className="ticket-footer">
    <span>Enjoy your movie!</span>
    <button
      className="nav-btn"
      onClick={() => cancelBooking(booking._id)}
    >
      Cancel Booking
    </button>
  </div>
</div>
        ))
      )}
    </div>
  );
}

export default MyBookings;