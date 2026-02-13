// const url = require("url");
// constmyurl = new URL("http://localhost:3000/login?user=admin&role=teacher");

// console.log(myUrl.hostname); //localhost
// console.log(myUrl.pathname); //login
// //console.log(myUrl.search); //?user=admin&role=teacher
// //console.log(myUrl.searchParams.get("user")); //admin
// console.log(myUrl.searchParams.get("role")); //teacher //Importatnt
// console.log(myUrl.protocol); //http:
// console.log(myUrl.port); //3000
// console.log(myUrl.search); //?user=admin&role=teacher
// console.log(myUrl.toString()); //http://localhost:3000/login?user=admin&role=teacher
// console.log(myUrl.href); //http://localhost:3000/login?user=admin&role=teacher

const url=require("url");
const myUrl=new URL("http://localhost:3000/login?user=admin&role=teacher");
console.log(myUrl.hostname);
console.log(myUrl.pathname);
console.log(myUrl.searchParams.get("role"))
console.log(myUrl.protocol);

console.log(myUrl.port);
console.log(myUrl.search)
console.log(myUrl.toString());
console.log(myUrl.href);