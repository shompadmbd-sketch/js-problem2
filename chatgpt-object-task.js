let students = [
    {name: "Rahim", age: 18},
    {name: "Karim", age: 25},
    {name: "Amin", age: 20}
]

for(let i = 0; i< students.length; i++){
    if(students[i].age>= 21){
       console.log(students[i].name)
       console.log(students[i].age)
    }
}