let person = {
    name : 'Steve',
    age : 24,
    isStudent : true,
    print(){
        console.log(`${name} ${this.name}`);
    }
};

person.print();

const age = 'age';
// console.log(person.age);
// console.log(person['age']);
// console.log(person[age]);

// for(let key in person){
//     console.log(`${key} stores ${person[key]}`);
// }

let calculator = {
    add:function(x,y){
        return x + y;
    },
    subtract(x,y){
        return x-y;
    }
}

// console.log(calculator.add(4,5));

console.log(JSON.stringify(calculator));
console.log('------------');
console.log(calculator);