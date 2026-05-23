interface Details{
    Student:string;
    Course:string;
    Teacher:string;
}

function mark(details:Details):void{
    console.log(`${details.Student} is enrolled in ${details.Course} taught by ${details.Teacher}`);
}

const d1:Details = {Student:"Dikha",Course:"TypeScript",Teacher:"Saketh"};
mark(d1);