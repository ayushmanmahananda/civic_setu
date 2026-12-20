const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
    type : {
        type : String,
        required : true,
        trim : true
    },
    description : {
        type : String,
        required : [true, "Description is required"], 
        trim : true,
         maxlength: 500
    },
    lat : {
        type : Number,
        required : true,
        min : -90,
        max : 90
    },
    lng : {
        type : Number,
        required : true,
        min: -180,
        max: 180
    },
    status : {
        type : String,
        enum : ["Submitted", "Acknowledged", "In Progress", "Resolved"],
        default : "Submitted"
    },
    priority : {
        type : String,
        enum : ["Low", "Medium", "High"],
        default: "Medium"
    }
} , {timestamps : true});

const Issue = mongoose.model("Issue", issueSchema);

module.exports = Issue