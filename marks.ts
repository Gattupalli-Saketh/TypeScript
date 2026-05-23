type Student ={
    name : string;
    marks : number;
};

function isPass(student:Student):boolean{
    return student.marks >= 35;
}

const s1:Student = {name:'Dikha',marks:73};
const s2:Student = {name:'Swna',marks:28};
console.log(s1.name);
console.log(isPass(s1));
console.log(s2.name);
console.log(isPass(s2));