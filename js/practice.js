// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables – name and city consts, visits counter, template string
const myName = "Michelle";
const city = "Mississauga";
let visits = 0;
visits += 1;
show(`Hello, my name is ${myName}. I live in ${city}. I have visited this page ${visits} time(s).`);

// Task 2: ticketLabel returns Child, Adult or Senior based on age
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places – show the count, the last place, then every place
const places = ["Toronto", "Mississauga", "Montreal", "Calgary", "Ottawa"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects – show "Title: $price" for each item
const menu = [
  { title: "Cheeseburger", category: "Meals", price: 5 },
  { title: "Fries", category: "Snacks", price: 3 },
  { title: "Soda", category: "Drinks", price: 1 },
  { title: "Muffin", category: "Snacks", price: 2 },
];
for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: totalPrice adds up the price of every object in an array
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(menu)}`);