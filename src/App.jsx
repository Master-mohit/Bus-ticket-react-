import React, { useState } from 'react';

const App = () => {
  const [From, SetFrom] = useState("");
  const [To, SetTo] = useState("");
  const [Date, SetDate] = useState("");
  const [Result, SetResult] = useState([]);
  const [searchDone, setSearchDone] = useState(false);

  const buses = [
    { id: 1, from: 'Indore', to: 'Bhopal', date: '2025-09-26', time: '10:00 AM', seat: '21A' },
    { id: 2, from: 'Indore', to: 'Mumbai', date: '2025-09-26', time: '02:00 PM', seat: '15B' },
    { id: 3, from: 'Bhopal', to: 'Pune', date: '2025-04-27', time: '09:00 AM', seat: '10C' },
    { id: 4, from: 'Mumbai', to: 'Goa', date: '2025-09-28', time: '01:00 PM', seat: '05D' },
    { id: 5, from: 'Pune', to: 'Bangalore', date: '2025-10-29', time: '11:00 AM', seat: '12E' },
    { id: 6, from: 'Goa', to: 'Hyderabad', date: '2025-03-30', time: '03:00 PM', seat: '18F' },
    { id: 7, from: 'Hyderabad', to: 'Chennai', date: '2025-11-01', time: '08:00 AM', seat: '3G' }
  ];

  const SubmitHandler = () => {
    const matchingResult = buses.filter(bus =>
      bus.from.toLowerCase() === From.toLowerCase() &&
      bus.to.toLowerCase() === To.toLowerCase() &&
      bus.date === Date
    );

    SetResult(matchingResult);
    setSearchDone(true); // 
  };

  return (
    <div className="container">
      <h1 className="heading">🚌 Bus Ticket Booking</h1>

      
      <div className="form-card">
        <div className="form-group">
          <label>From</label>
          <input 
            type="text" 
            placeholder="Enter starting location" 
            value={From} 
            onChange={(e) => SetFrom(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label>To</label>
          <input 
            type="text" 
            placeholder="Enter destination" 
            value={To} 
            onChange={(e) => SetTo(e.target.value)} 
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input 
            type="date" 
            value={Date} 
            onChange={(e) => SetDate(e.target.value)} 
          />
        </div>

        <button onClick={SubmitHandler} className="btn">🔍 Search Buses</button>
      </div>

      {/* Ticket Preview */}
      <div className="ticket">
        <h2>🎟️ Ticket Preview</h2>
        {searchDone ? (
          Result.length > 0 ? (
            Result.map(b => (
              <div key={b.id} className="ticket-body">
                <p><b>From:</b> {b.from}</p>
                <p><b>To:</b> {b.to}</p>
                <p><b>Date:</b> {b.date}</p>
                <p><b>Time:</b> {b.time}</p>
                <p><b>Seat:</b> {b.seat}</p>
              </div>
            ))
          ) : (
            <p className="no-bus">No bus found. Please check details.</p>
          )
        ) : null}
      </div>
    </div>
  );
};

export default App;
