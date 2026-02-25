let person= {
    name: "Vaibhav",
    age: 23,
    job: "Developer",
    1 : "number",
    courses: ["html", "js", "css"],
    "is Admin": "true"
};
// console.log(person.name);
// console.log(person["job"]);
// console.log(person["is Admin"]);
for (let key in person) {
  console.log(key, ":", person[key]);
}
