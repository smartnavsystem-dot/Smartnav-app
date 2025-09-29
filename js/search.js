// // /campus-app/js/search.js
// document.getElementById("searchBox").addEventListener("input", function () {
//   const query = this.value.toLowerCase();
//   const results = document.getElementById("results");

//   // Dummy data for now
//   const buildings = ["Library", "Science Block", "Admin Office"];
//   const notices = ["Orientation on Monday", "Library closed Friday"];

//   let output = "<h3>Results:</h3><ul>";
//   buildings.concat(notices).forEach(item => {
//     if (item.toLowerCase().includes(query)) {
//       output += `<li>${item}</li>`;
//     }
//   });
//   output += "</ul>";
//   results.innerHTML = output;
// });

// const searchInput = document.getElementById('search-input');
// const suggestionsList = document.getElementById('suggestions-list');
// const historyList = document.getElementById('history-list');

// const popularLocations = ['Library', 'Admin Block', 'ICT Center', 'Cafeteria', 'Lecture Hall'];

// function updateSuggestions(value) {
//   suggestionsList.innerHTML = '';
//   if (value.length === 0) return;

//   const filtered = popularLocations.filter(loc => loc.toLowerCase().includes(value.toLowerCase()));
//   filtered.forEach(loc => {
//     const li = document.createElement('li');
//     li.textContent = loc;
//     li.onclick = () => selectLocation(loc);
//     suggestionsList.appendChild(li);
//   });
// }

// function selectLocation(location) {
//   searchInput.value = location;
//   saveToHistory(location);
//   suggestionsList.innerHTML = '';
//   // You can trigger map navigation here
// }

// function saveToHistory(location) {
//   let history = JSON.parse(localStorage.getItem('searchHistory')) || [];
//   if (!history.includes(location)) {
//     history.unshift(location);
//     if (history.length > 5) history.pop(); // Limit to 5 items
//     localStorage.setItem('searchHistory', JSON.stringify(history));
//     renderHistory();
//   }
// }

// function renderHistory() {
//   historyList.innerHTML = '';
//   const history = JSON.parse(localStorage.getItem('searchHistory')) || [];
//   history.forEach(loc => {
//     const li = document.createElement('li');
//     li.textContent = loc;
//     li.onclick = () => selectLocation(loc);
//     historyList.appendChild(li);
//   });
// }

// searchInput.addEventListener('input', () => updateSuggestions(searchInput.value));
// window.addEventListener('load', renderHistory);

const searchInput = document.getElementById('search-input');
const suggestionsList = document.getElementById('suggestions-list');
const historyList = document.getElementById('history-list');

// Sample campus locations
const popularLocations = [
  'Library',
  'Admin Block',
  'ICT Center',
  'Cafeteria',
  'Lecture Hall A',
  'Engineering Workshop',
  'Medical Center',
  'Student Affairs',
  'Hostel Block B',
  'Sports Complex'
];

// Update suggestions as user types
function updateSuggestions(value) {
  suggestionsList.innerHTML = '';
  if (!value) return;

  const filtered = popularLocations.filter(loc =>
    loc.toLowerCase().includes(value.toLowerCase())
  );

  filtered.forEach(loc => {
    const li = document.createElement('li');
    li.textContent = loc;
    li.onclick = () => selectLocation(loc);
    suggestionsList.appendChild(li);
  });
}

// Handle location selection
function selectLocation(location) {
  searchInput.value = location;
  saveToHistory(location);
  suggestionsList.innerHTML = '';
  alert(`Navigating to ${location}...`);
  // Optional: trigger map zoom or route logic here
}

// Save search to localStorage
function saveToHistory(location) {
  let history = JSON.parse(localStorage.getItem('searchHistory')) || [];
  history = history.filter(item => item !== location); // Remove duplicates
  history.unshift(location); // Add to top
  if (history.length > 5) history.pop(); // Limit to 5
  localStorage.setItem('searchHistory', JSON.stringify(history));
  renderHistory();
}

// Render recent searches
function renderHistory() {
  historyList.innerHTML = '';
  const history = JSON.parse(localStorage.getItem('searchHistory')) || [];
  history.forEach(loc => {
    const li = document.createElement('li');
    li.textContent = loc;
    li.onclick = () => selectLocation(loc);
    historyList.appendChild(li);
  });
}

// Event listeners
searchInput.addEventListener('input', () => updateSuggestions(searchInput.value));
window.addEventListener('load', renderHistory);