const API = "http://localhost:4000";

function loadSeats() {
  fetch(API + "/seats")
    .then(res => res.json())
    .then(seats => {
      const container = document.getElementById("seats");
      container.innerHTML = "";

      Object.keys(seats).forEach(id => {
        const div = document.createElement("div");
        div.className = "seat " + (seats[id] === "BOOKED" ? "booked" : "");
        div.innerText = id;

        if (seats[id] !== "BOOKED") {
          div.onclick = () => bookSeat(id);
        }

        container.appendChild(div);
      });
    });
}

function bookSeat(id) {
  fetch(API + "/book", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ seat: id })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
    loadSeats();
  });
}

loadSeats();
