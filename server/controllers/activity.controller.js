import Activity from "../models/Activity.js";

// Get All

export const getActivities = async(req,res)=>{

    try{

        const activities=await Activity.find().sort({date:1});

        res.json(activities);

    }

    catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};


// Add

export const addActivity=async(req,res)=>{

    try{

        const activity=await Activity.create(req.body);

        res.status(201).json({
            success:true,
            activity
        });

    }

    catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};


// Update

export const updateActivity=async(req,res)=>{

    try{

        const activity=await Activity.findByIdAndUpdate(

            req.params.id,

            req.body,

            {new:true}

        );

        res.json({

            success:true,

            activity

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};


// Delete

export const deleteActivity=async(req,res)=>{

    try{

        await Activity.findByIdAndDelete(req.params.id);

        res.json({

            success:true,

            message:"Activity Deleted"

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};