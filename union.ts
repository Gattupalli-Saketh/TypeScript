type User = {
    name: string;
    age : number;
}

type Admin = {
    role: string;
}

type UserOrAdmin = User | Admin;
type FullProfile = User & Admin;

const user1: UserOrAdmin = {name: 'Alice', age: 30};
const user2: FullProfile = {name: 'Bob', age: 25, role: 'Manager'};

console.log(user1);
console.log(user2);