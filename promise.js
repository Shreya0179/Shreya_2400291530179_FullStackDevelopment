
// function getBook(){
//     return new Promise((resolve, reject) => {
// }

//then, catch, finally ke through hum promise ko handle karte h
//resolve is used to return the successful result
//if first promise is resolved then only second promise will be called
//then is used to handle the resolved promise
//catch is used to handle the rejected promise
//finally is used to execute code after promise is settled (either resolved or rejected)

// async function showBookDetails(){
//     const book = await getBook();
//     console.log(book);

//     const author = await getAuthor(book);
//     console.log(author);
//     const publisher = await getPublisher(author);
//     console.log(publisher);
// }   
//async await is used to handle promises in a more readable way
//async function is a function that returns a promise
//await is used to wait for the promise to be resolved before moving to the next line of code

// function getBook() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Math Book");
//         }, 2000);
//     });
// }

// function getAuthor(book) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Author of " + book + " is John Doe");
//         }, 2000);
//     });
// }

// function getPublisher(author) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Publisher of book written by " + author + " is ABC Publishers");
//         }, 2000);
//     });
// }

// // async await is used to handle promises in a more readable way
// async function showBookDetails() {
//     try {
//         const book = await getBook();
//         console.log(book);

//         const author = await getAuthor(book);
//         console.log(author);

//         const publisher = await getPublisher(author);
//         console.log(publisher);
//     } catch (error) {
//         console.log(error);
//     } finally {
//         console.log("Process completed");
//     }
// }

// // function call
// showBookDetails();

//Functions return Promises

function getBook() {
  return new Promise((resolve,reject) => {
    setTimeout(() => {
      resolve("Math Book");
    }, 2000);
  });
}

function getAuthor(book) {
  return new Promise((resolve,reject) => {
    setTimeout(() => {
      resolve("Author of " + book + " is John Doe");
    }, 2000);
  });
}

function getPublisher(author) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Publisher of " + author + " is ABC Publishing");
    }, 2000);
  });
}

// Step 2: Promise chaining (NO callback hell)

getBook()
  .then((book) => {
    console.log(book);
    return getAuthor(book);
  })
  .then((author) => {
    console.log(author);
    return getPublisher(author);
  })
  .then((publisher) => {
    console.log(publisher);
  })
  .catch((error) => {
    console.log("Error:", error);
  }).finally(() => {
    console.log("All operations completed");
  });
