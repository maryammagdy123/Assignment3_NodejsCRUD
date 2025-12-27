const fs = require("node:fs");

const readStream = fs.createReadStream("./big.txt");
readStream.on("data", (chunk) => {
  console.log("===reading data in chunks===");
  console.log(chunk);
});
readStream.on("end", () => {
  console.log("===no more data to read===");
});
readStream.on("close", () => {
  console.log("===stream closed===");
});

//======================================================================
const readStream2=fs.createReadStream("./src.txt")
 const writeStream = fs.createWriteStream("./dest.txt");

readStream2.on("data", (chunk) => {
  writeStream.write(chunk);
});
readStream2.on("end", () => {
  writeStream.end(); 
});
//==============================================
const readStream3=fs.createReadStream("./data.txt")
const writeStream3=fs.createWriteStream("./data.txt.gz")
readStream3.pipe(writeStream3);

writeStream3.on("finish", () => {
  console.log("===copy completed===");
});
