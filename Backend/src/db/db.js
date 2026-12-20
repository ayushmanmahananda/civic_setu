const mongoose = require('mongoose');

const connectDb = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Successfully connected to Db ...🫡 ")
    } catch (error) {
        console.error("error connecting to Db...!", error.message);
        process.exit(1);
    }
}

module.exports = connectDb