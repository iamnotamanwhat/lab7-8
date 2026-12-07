// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables

const Name = "Michelle";
const city = "Mississauga";
let visits = 0;
visits += 1;
show(`Hello, my name is ${Name}. I live in ${city}. I have visited this page ${visits} time(s).`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child Ticket";
  } else if (age >= 13 && age <= 64) {
    return "Adult Ticket";
  } else {
    return "Senior Ticket";
  }
}

show('age 8: ${ticketLabel(8)}');
show('age 30: ${ticketLabel(30)}');
show('age 70: ${ticketLabel(70)}');


// Task 3: Array of places

const places = ["Toronto", "Mississauga", "Montreal", "Calgary", "Ottawa"];
show('numver of places: ${places.length}');
show('last place: ${places[places.length - 1]}');
for (cost place of places) {
  show(place);
}


// Task 4: Array of objects

const menu=[
  {title: "Cheeseburger", category: "meal", price: 5},
  {title: "Fries", category: "side", price: 3},
  {title: "Soda", category: "beverage", price: 1},
  {title: "Muffin", category: "snack", price: 2}
];

for (const item of menu) {
  show('${item.title} (${item.category}) - $${item.price}');
}

// Task 5: Function with a loop (totalPrice)

function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total += item.price;
  }
  return total;

}

show('Total price: $${totalPrice(menu)}');