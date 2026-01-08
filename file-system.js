const fs = require("fs");

// Create file
fs.writeFileSync("welcome.txt", "Hello Node");

// Read file
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
  } else {
    console.log(data);
  }
});
