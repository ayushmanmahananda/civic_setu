require('dotenv').config();
const app = require('./src/app.js');
const connectDb = require('./src/db/db.js')
const PORT = process.env.PORT || 5000;

connectDb().then(() => {
    app.listen(PORT , () => {
        console.log(`backend server is running at : http://localhost:${PORT}`)
    })    
})

