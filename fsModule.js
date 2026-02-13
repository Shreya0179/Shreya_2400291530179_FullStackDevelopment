const fs = require("fs");
//block2
// try{
//     const data = fs.readFileSync("data.txt", "utf-8");
//     console.log("File content:", data);
// }
// catch(err){
//     console.log("Error reading file:", err.message);
// }
// console.log("This will work after file read is completed.");
// console.log("requires 2d data from file");
// console.log("requires 3d data from file");


//block 1
// fs.readFile("data.txt", "utf8", (err, data) => {
//     if (err) {
//         console.log("Error reading file:", err.message);
//         return;
//     }
//     console.log('File contents:', data);
// });
// console.log("requires 2d data from file");
// console.log("requires 3d data from file");

//block 3 willcreate code.txt if not exist. otherwise, if exist it will manually write
// fs.writeFileSync("code.txt", "Hello, this is sample data.", (err) => {
//     if (err) {
//         console.log("Error writing file:", err.message);
//         return;
//     }
//     console.log("File written successfully.");
// });

//block 4 append (async/non-blocking)
// fs.appendFile("data.txt", "\nNew employee added", (err) => {
//     if (err) {
//         console.log("Error appending to file:", err.message);
//         return;
//     }
//     console.log("Data appended successfully.");
// });

//block 5 deleting file(async/non-blocking)
// fs.unlink("data.txt", (err) => {
//     if (err) {
//         console.log("Error deleting file:", err.message);
//         return;
//     }
//     console.log("File deleted successfully.");
// });

//i created data.txt again for rename operation

//block 6 Rename file(async/non-blocking)
// fs.rename("data.txt", "Datttaa.txt", (err) => {
//     if (err) {
//         console.log("Error renaming file:", err.message);
//         return;
//     }
//     console.log("File renamed successfully.");
// });

//block 7 create directory/ making folder
fs.mkdir("employee", (err) => {
    if (err) throw err;
    console.log("Folder created successfully.");
});