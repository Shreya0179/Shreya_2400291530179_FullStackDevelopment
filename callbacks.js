// without callback
//callback is a function that we assign as an arguememt to another function
// function getBook(){
//     setTimeout(() => {
//         return "Math Book";
// }, 2000);
// }

////-------------------
//without callback 

// function getBook() {
//   setTimeout(() => {
//     return "Math Book";
//   }, 2000);
// }

// let book = getBook();
// console.log(book);


//using callback to get the book 

// function getBook(callback) {
//   setTimeout(() => {
//     callback("Math Book");
//   }, 2000);
// }

// getBook(function(book) {
//   console.log(book);
// });


// callback hell example

function getBook(callback) {
  setTimeout(() => {
    callback("Math Book");
  }, 2000);
}  


function getAuthor(book, callback) {
  setTimeout(() => {
    callback("Author of " + book + " is John Doe");
  }, 3000);
}

function getPublisher(author, callback) {
  setTimeout(() => {
    callback("Publisher of " + author + " is ABC Publishing");
  }, 5000);
}



getBook(function(book) {
  console.log(book);
  getAuthor(book, function(author) {       
    console.log(author);
    getPublisher(author, function(publisher) {
      console.log(publisher);
    });
  });
});

////----------------------------
// function getBook(callback){
//     setTimeout(() => {
//         callback("Math Book");
//     }, 2000);
// }

// // getBook(function(book){
// //     console.log(book);
// // });

// function getAuthor(book, callback){
//     setTimeout(() => {
//         callback("Author of " + book + " is John Doe");
//     }, 2000);
// }

// function getPublisher(author, callback){
//     setTimeout(() => {
//         callback("Publisher of book written by " + author + " is ABC Publishers");
//     }, 2000);
// }
// //callback hell
//     getBook(function(book){
//         console.log(book);
//         getAuthor(book, function(author){
//             console.log(author);
//             getPublisher(author, function(publisher){
//                 console.log(publisher);
//             });
//         });
//     });

//time taking command ke liye hum callback ka use krte h
//callback is used to do a task in a specific time without blocking the main thread
//without callback output will not print after 2 sec because main thread will not wait for 2 sec.
//callback hell is a situation where we have multiple nested callbacks which makes the code hard to read and maintain