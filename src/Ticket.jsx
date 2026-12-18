function Ticket({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="ticket-overlay">
      <div className="ticket-card">
        <h1>🎬 IMOVIES</h1>
        <p className="ticket-status">BOOKING CONFIRMED</p>

        <h2>{booking.movie}</h2>

        <div className="ticket-details">
          <p><strong>Booking ID:</strong> {booking._id}</p>
          <p><strong>Seats:</strong> {booking.seats.join(", ")}</p>
          <p><strong>Total:</strong> ₹{booking.totalAmount}</p>
          <p>
                        <strong>Date:</strong>{" "}
            {new Date(booking.bookingDate).toLocaleString()}
          </p>
        </div>

        <h3>ENJOY YOUR MOVIE! 🍿</h3>

        <button onClick={() => window.print()}>
          Print Ticket
        </button>

        <button onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default Ticket;