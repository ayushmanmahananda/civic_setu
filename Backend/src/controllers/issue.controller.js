const Issue  = require('../models/issue.model.js')

//post
const createIssue = async(req,res) => {
    
    try {
        const {type, description, lat, lng, priority} = req.body;
        const data = await Issue.create({
            type : type,
            description : description,
            lat : lat,
            lng : lng,
            priority : priority
        })

        res.status(201).json({
            message : "issue created successfully !",
            data
        })
    } catch (error) {
        if(error.name ===  "ValidationError"){
            res.status(400).json({ message: error.message  });
        } else{
            console.error(error);
            res.status(500).json({message : "Internal server error...! "})
        }        
    }
}

//get 

const getIssues = async (req, res) => {
    try {
        const {type , status } = req.query;

        const filter = {};

        if(type){
            filter.type = type;
        }

        if(status){
            filter.status = status;
        }

        const issueData = await Issue.find(filter)
                                        .sort({createdAt : -1}) ;


        res.status(200).json({
                message : "Issue fetched successfully",
                data : issueData
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch issues",            
        });
        console.error(error)
    }
};




module.exports = {createIssue , getIssues}