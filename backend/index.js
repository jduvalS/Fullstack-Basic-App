const express = require("express");

const app = express();

const PORT = 3001;

app.get("/api/mensaje", (req, res) => {
    res.json({
        mensaje: "hola backedn",
        curso: "arquitectura del software"
    });
});


app.listen(PORT, () => {
    console.log(`servidor en  http://localhost:${PORT}`);

});

