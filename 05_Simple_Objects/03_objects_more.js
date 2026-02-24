const p1 = new Object();
p1.Id = 10;
p1.City = "Delhi";
p1.Team = "RCB";

console.log("P1:",p1);

const p2 = {};
p2.Id = 20;
p2.Name = "Sehwag";
p2.Country = "India";
console.log(p2.Id);
console.log(p2.Name);
console.log(p2.Country);

const players = {p1,p2};
console.log(players);

const team = {...p1,...p2};
console.log(team);

console.log("Keys:",Object.keys(team));
console.log("Values:",Object.values(team));
