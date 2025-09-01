
// This is the list of an array which create at least 5 patient objects
let patients = [
    { name: "Nestory", age: 25, gender: "F", illness: "Malaria", dob: "2000-01-01", doa: "2025-07-29", blood: "A+" },
    { name: "Kabongo", age: 45, gender: "M", illness: "HIV", dob: "1980-06-12", doa: "2025-07-25", blood: "B-" },
    { name: "Debaba", age: 27, gender: "F", illness: "Malaria", dob: "1998-03-15", doa: "2025-07-20", blood: "O+" },
    { name: "David", age: 50, gender: "M", illness: "Diabetes", dob: "1975-09-10", doa: "2025-07-15", blood: "AB+" },
    { name: "Evalist", age: 38, gender: "F", illness: "Pneumonia", dob: "1987-01-05", doa: "2025-07-10", blood: "A-" }
];

//This is a code that adds a new patient using push()
patients.push({ name: "Sheila", age: 29, gender: "M", illness: "Malaria", dob: "1996-08-22", doa: "2025-08-01", blood: "B+" });

//This is a method that removes a discharged patient (using splice)
let dischargedPatient = patients.splice(2, 1); // Removes Clara
console.log("------Discharged:", dischargedPatient[0].name);

//Show the name and illness of each patient using a for loop
console.log("\n--- Patient List ---");
for (let i = 0; i < patients.length; i++) {
    console.log(`Name: ${patients[i].name}, Illness: ${patients[i].illness}`);
}

//This is used to show atients with a specific illness (e.g., Malaria)
let malariaPatients = patients.filter(patient => patient.illness === "Malaria");
console.log("\n--- Patients with Malaria ---");
malariaPatients.forEach(p => console.log(p.name));

//This is the code that is used count the total number of patients
console.log(`\nTotal Patients: ${patients.length}`);

// Calculating the average age of all patients
let totalAge = patients.reduce((sum, patient) => sum + patient.age, 0);
let avgAge = totalAge / patients.length;
console.log(`Average Age: ${avgAge.toFixed(1)} years`);
