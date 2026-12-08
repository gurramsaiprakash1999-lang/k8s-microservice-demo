const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.json({
        message: "Microservice running on Kubernetes!",
        version: "2.0.0",
        status: "Healthy & Updated"
    });
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
