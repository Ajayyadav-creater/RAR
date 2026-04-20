// SAMPLE DATA (you can replace with backend later)

const members = [
  { name: "Ajay", bike: "Royal Enfield", role: "Leader" },
  { name: "Rahul", bike: "KTM Duke", role: "Rider" }
];

const rides = [
  { title: "Arunachal Ride", cost: 5000 },
  { title: "Tawang Expedition", cost: 8000 }
];

// LOAD MEMBERS
const membersList = document.getElementById("membersList");

members.forEach(m => {
  membersList.innerHTML += `
    <div class="card">
      <h3>${m.name}</h3>
      <p>${m.bike}</p>
      <span>${m.role}</span>
    </div>
  `;
});

// LOAD RIDES
const ridesList = document.getElementById("ridesList");

rides.forEach(r => {
  ridesList.innerHTML += `
    <div class="card">
      <h3>${r.title}</h3>
      <p>₹${r.cost}</p>
      <button onclick="joinRide()">Join</button>
    </div>
  `;
});

// JOIN RIDE
function joinRide() {
  alert("Redirect to payment gateway");
}

// FORM SUBMIT
document.getElementById("joinForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Request Submitted!");
});