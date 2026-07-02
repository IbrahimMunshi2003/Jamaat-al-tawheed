import Message from "../models/Message.js";

export const getMessages = async (req, res) => {

    try {

        const messages = await Message
            .find()
            .sort({ createdAt: -1 });

        res.json(messages);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

export const getMessage = async (req, res) => {

    try {

        const message = await Message.findById(req.params.id);

        res.json(message);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

export const markAsRead = async (req, res) => {

    try {

        const message = await Message.findByIdAndUpdate(

            req.params.id,

            {
                read: true,
            },

            {
                new: true,
            }

        );

        res.json(message);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

export const deleteMessage = async (req, res) => {

    try {

        await Message.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};