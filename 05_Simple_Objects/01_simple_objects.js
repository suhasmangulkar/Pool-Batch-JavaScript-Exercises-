const player = {
    name: "Sachin",
    "full name": "Sachin Tendulkar",
    age: 47,
    country: "India",
    email: "sachin@cricket.com",
    isRetired: true,
    achievements: ["Most runs in ODIs", "Most centuries in Tests"],
    contacts: {"mobile": "9876543210", "resi": "0123456789", "office": "0987654321" }
}
 
console.log("Player:", player);
console.log("Player Name:", player.name);
console.log("Player Full Name:", player["full name"]);
console.log("Player Age:", player.age);
console.log("Player Achievements:", player.achievements);
console.log("Player Contact Mobile:", player.contacts.mobile);
console.log("Player Contact Office:",player.contacts.office);