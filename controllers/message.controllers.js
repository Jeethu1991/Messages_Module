const Service = require("../services/message.services");

/************************************ Used to create a message ********************************** */

exports.InsertMessage = async (req, res) => {

    try {
    
            const result = await Service.InsertMessage(req)
            res.status(result.status_code).send(result);
    
        } catch (error) {
            console.error(error);
            res.status(400).send({
                success_status: false, response: error
            });
        }
    
};


exports.UpdateMessage = async (req, res) => {

    try {    
            const result = await Service.UpdateMessage(req)
            res.status(result.status_code).send(result);
    
        } catch (error) {
            console.error(error);
            res.status(400).send({
                success_status: false, response: error
            });
        }
    
};


exports.getmessage = async (req, res) => {
    
    try {    
            const result = await Service.getmessage(req)
            res.status(result.status_code).send(result);
    
        } catch (error) {
            console.error(error);
            res.status(400).send({
                success_status: false, response: error
            });
        }  
         
};

exports.getusermessage = async (req, res) => {

    try{
            const result = await Service.getusermessage(req)
            res.status(result.status_code).send(result);
    
        }
        catch (error) {
            console.error(error);
            res.status(400).send({
                success_status: false, response: error
            });
        }   
    };

exports.getlocationusermessage = async (req, res) => {

    try{
            const result = await Service.getlocationusermessage(req)
            res.status(result.status_code).send(result);
    
        }
        catch (error) {
            console.error(error);
            res.status(400).send({
                success_status: false, response: error
            });
        }   
    };

exports.getlocationmessage = async (req, res) => {

    try{
            const result = await Service.getlocationmessage(req)
            res.status(result.status_code).send(result);
    
        }
        catch (error) {
            console.error(error);
            res.status(400).send({
                success_status: false, response: error
            });
        }   
    };

exports.deletemessage = async (req, res) => {

    try{
        const result = await Service.deletemessage(req)
        res.status(result.status_code).send(result);

    }
    catch (error) {
        console.error(error);
        res.status(400).send({
            success_status: false, response: error
        });
    }   
};