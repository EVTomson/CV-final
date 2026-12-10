const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;


app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));



app.get('/', (req, res) => {
  const jsonFilePath = path.join(__dirname, 'data', "CVData.json"); 
  fs.readFile(jsonFilePath, (error, dataFromFile) => {
    if (error) {
      console.error("Failed to read from file:", error);
      return res.status(500).send("Failed to read from file.");
    } 

    const jsonData = JSON.parse(dataFromFile);
    res.render("index", {CV: jsonData});
    ///console.log(jsonData);
   // res.json(JSON.parse(dataFromFile));
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port` + PORT);
});