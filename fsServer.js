// const http = require("http"); //server module for server creation
// const fs = require("fs"); //file system module for file handling

// const server = http.createServer((req, res) => {

//     if (req.url === "/read-employee") {
//         fs.readFile("employeeData.txt", "utf-8", (err, data) => {
//             if (err) {
//                 res.writeHead(500, { 'Content-Type': 'text/plain' }); //error 404(due to 500) and not found(contenttype,textplain)
//                 res.end("File not found");
//                 return;
//             }
//             res.writeHead(200, { 'Content-Type': 'text/plain' }); //success 200 and contenttype textplain
//             res.end(data);
//         }
//         );
//     } else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' }); //error 404 and not found(contenttype,textplain)
//         res.end("Route not found");
//     }
// });



//.......
// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {

//   if (req.url === "/read-employee") {

//     fs.readFile("employeeData.txt", "utf-8", (err, data) => {
//       if (err) {
//         res.writeHead(500, { "Content-Type": "text/plain" });
//         res.end("File not found");
//         return;
//       }

//       res.writeHead(200, { "Content-Type": "text/plain" });
//       res.end(data);
//     });

//   } else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Route not found");
//   }
// });

// const PORT = 3000;
// server.listen(PORT, () => {
//    console.log(`Server is running on http://localhost:${PORT}`);
// });

// const http = require("http");
// const fs = require("fs");

// const server = http.createServer((req, res) => {
//   if (req.url === "/write-employee") {
//     const empData = {
//       id: 101,
//       name: "Shreya",
//       department: "AIML",
//     };

//     fs.writeFile(
//       "empData.json",
//       JSON.stringify(empData, null, 2),
//       (err) => {
//         if (err) {
//           res.writeHead(500, { "Content-Type": "text/plain" });
//           res.end("Error writing file");
//           return;
//         }

//         // success response
//         res.writeHead(200, { "Content-Type": "text/plain" });
//         res.end(JSON.stringify({message: "Employee data written successfully"}));
//       }
//     );
//   } else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Route not found");
//   }
// });

// // server listen
// server.listen(3000, () => {
//   console.log("Server running on port 3000");
// });


const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  if (req.url === "/read") {
    fs.readFile("empData.json", "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("File not found");
        return;
      }

      // Convert string → JSON object
      const empData = JSON.parse(data);

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(empData));
    });
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Route not found" );
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
