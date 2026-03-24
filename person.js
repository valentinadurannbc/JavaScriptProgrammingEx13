//constructor class
const Person = function (fName, lName, dob) {
    this.firstName = fName;
    this.lastName = lName;
    this.dateOfBirth = dob;

    this.toString = () => {
       
        console.log(this.dateOfBirth instanceof Date);
       
        return `${this.firstName} ${this.lastName} DOB: ${this.dateOfBirth.toDateString()}`;

    }
}

const person1 = new Person('Val' , 'Duran', new Date(2000, 0, 1));
const person2 = new Person('Justin' , 'Cormier', new Date(1999, 0, 1));
const person3 = new Person('Jean' , 'Cormier', new Date(2001, 0, 1));
const person4 = new Person('Jennifer' , 'Cusack', new Date(2949, 0, 1));
const person5 = new Person('Mac' , 'McCormark', new Date(1970, 0, 1));
const person6 = new Person('Hellen' , 'Smith', new Date(1989, 0, 1));

let people = [person1,person2,person3,person4];

function printResult(people){
    console.log('~~~~~');
    console.log(`${people.length} results found`);

    for (const person of people) {
        console.log(person.toString());
    }
}
printResult(people);

console.log(people);

console.log(person1.toString());

console.log('------Filtering-------');

let query = people.filter( person => {

    return person.firstName === 'Jennifer' || person.lastName === 'Cormier';

});

printResult(query);

//partial last name search. starts with 
let search = 'Cu';
query = people.filter(person => {

    //starts with
return person.lastName.indexOf(search) === 0;

//string appears anywhere
//return person.lastName.indexOf(search) >=0;

}); 

printResult(query);

//find people with first name starts with J

search = 'Je';
query = people.filter( x => {

    return x.firstName.indexOf(search) === 0;

});

printResult(query);


//------------------

search = 's';
query = people.filter( person => {

    return person.lastName.toLowerCase().indexOf(search) !== -1;

});

printResult(query);

console.log('-------Find------');

let findChris = people.find(person => {
    return person.firstName === 'chris'; // case sensitive undefined
});


//truthiness

if(!!findChris){
    
    console.log('Cris was found');
} else {
    console.log('Cris was not found.');
}

//find me Cormier

let findCormier = people.find(person => {
    return person.lastName === 'Cormier';
});

console.log(findCormier);

let firstNames = people.map(person => {

    return {
        wholeName: `${person.lastName},  ${person.firstName}`
    }
});

console.log(firstNames);

console.log('------Sorting------');

//Sort our people by lastname
//permanently modifies the order
people.sort((a,b) => {

    //asc
        return a.lastName > b.lastName ? 1:-1

    //des
    //return a.lastName > b.lastName ? -1:1

});

printResult(people);

//sort oldest to youngest
people.sort((a,b) => {

return a.dateOfBirth - b.dateOfBirth;

//youngest to oldest
//return b.dateOfBirth - a.dateOfBirth;


});

printResult(people);