import { useEffect, useState } from "react";
import { getHotels } from "./services/api";

function App() {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const response = await getHotels();
      setHotels(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Hotel Booking App</h1>

      {hotels.map((hotel) => (
        <div
          key={hotel.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px",
            borderRadius: "10px",
          }}
        >
          <img
      src={hotel.thumbnail}
      alt={hotel.name}
      width="300"
      style={{ borderRadius: "10px" }}
    />

    <h2>{hotel.name}</h2>

    <p>📍 {hotel.location}</p>

    <p>⭐ {hotel.rating}</p>

    <p>₹{hotel.price}</p>

    <p>{hotel.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;