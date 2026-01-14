console.log("Ashutosh Singh")
alert("Hello World");
let greeting="Hello";
let result=greeting+105;
console.log(result);
console.log(typeof result);
const myobj = {
    name:"Ashutosh",
    age:20
}
myobj.city="katihar";
console.log(myobj);
const user={name:"Ashutosh", age:20}
for(let key in user){
    console.log(key,":",user[key]); 
}
const colors=["Red", "Blue",  "green"];
for (let color of colors){
    console.log(color);
}
for(var i=0;i<5;i++){
    console.log(i);
}
function mean(a,b,c){
    let d=(a+b+c)/3;
    return d;
}
console.log("Mean is ",mean(2,3,4));
console.log("ash\"".length);
let text="Learning with javascript";
console.log(text.includes("Learning"));
console.log(text.startsWith("Learning"));
console.log(text.startsWith("Learning",1));
console.log(text.endsWith("javascript"));      
console.log(text.endsWith("with", 13));  // true (treat string length as 13: "Learning with")
console.log(text.toUpperCase());
let n=prompt("Enter the size of the array");
const arr=[];
let b;
for(var i=0;i<n;i++){
   if(b!=0){
     let a=prompt(`Enter the elements at index ${i}`);
     b=a;
    arr.push(b);
   }
   if(b==0){
    break;
   }
} 
console.log(arr);  
console.log(arr.filter(number=> number>4));
console.log(arr.reduce((number, num)=> number*num,1));
let mydate=new Date();
console.log(mydate.getFullYear());
let ele=document.getElementsByClassName("nav");
if(ele.length>0){
    ele[0].style.backgroundColor="red";
}
console.log(ele[0]);
let elem=document.getElementById('tt');
let btn1=document.getElementById('btn1');
let currmode="light";
btn1.addEventListener("click",()=>{
    if(currmode==="light"){
        btn1.style.backgroundColor="black";
        btn1.style.color="white";
    }
})
