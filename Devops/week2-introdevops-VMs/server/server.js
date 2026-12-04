const express = require('express');
const app  = express();
const port = 3000;

app.get('/' , (req,res) =>{
	res.send("Hello From Server");
});

app.listen(port , () => {
	console.log(`Server listen on http://localhost:${port}`);
});
