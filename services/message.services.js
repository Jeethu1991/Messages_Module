const { result } = require('lodash');
const Query = require('../query/message.query');


/************************* Used to create a message ************************************* */

exports.InsertMessage = async (req) => {

    try {
        if(req.query)
        {
            let query_builder;
            
            query_builder = {
                N_T_T_MessageHd_ID: parseInt(req.params.N_T_T_MessageHd_ID),
                N_T_M_LocationBusiness_ID: parseInt(req.params.N_T_M_LocationBusiness_ID),    
                N_T_T_ParentMessageDt_ID: parseInt(req.params.N_T_T_ParentMessageDt_ID),
                N_T_M_Staff_ID: parseInt(req.params.N_T_M_Staff_ID),
                N_T_M_User_ID: parseInt(req.params.N_T_M_User_ID),  
                V_MessageContent: req.params.V_MessageContent,
                B_Active: parseInt(req.params.B_Active)
        };
            
            const data = await Query.InsertMessage(query_builder);
            return data;
        }
        
        return({
                status_code: 201, success_status: false, response: "params are missing", result: data
        })  
            
        } catch (error) {
            console.error("--- 500 error :", error);
            return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
        }
           
}

/************************* Used to update a message ************************************* */

exports.UpdateMessage = async (req) => {

     try {
            if(req.query)
            {
                let query_builder;

                query_builder = {
                    N_T_T_MessageDt_ID: parseInt(req.params.N_T_T_MessageDt_ID),
                    N_T_T_MessageHd_ID: parseInt(req.params.N_T_T_MessageHd_ID),
                    N_T_M_Staff_ID: parseInt(req.params.N_T_M_Staff_ID), 
                    N_T_M_User_ID: parseInt(req.params.N_T_M_User_ID), 
                    V_MessageContent: req.params.V_MessageContent,
                    B_Active: parseInt(req.params.B_Active)
                };
                
                const data = await Query.UpdateMessage(query_builder);
                return data;
            }

            return({

                status_code: 201, success_status: false, response: "params are missing", result: data

            })

        } catch (error) {
            console.error("--- 500 error :", error);
            return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
        }
           
};

/************************* Used to get a message ************************************* */

exports.getmessage = async (req) => {
    
    try {
            if(req.params.N_T_T_MessageHd_ID && req.params.N_T_M_LocationBusiness_ID)
            {           
       
                let page = parseInt(req.query.Page);
                let limit = parseInt(req.query.Limit);
            
                let offset = (page - 1) * limit;

                let query_builder = {
                    N_T_T_MessageHd_ID: req.params.N_T_T_MessageHd_ID,
                    N_T_M_LocationBusiness_ID: req.params.N_T_M_LocationBusiness_ID,
                    Offset : offset,
                    Limit : limit
                };
                
                const data = await Query.getmessage(query_builder);
                return data;
            }

            return({

                status_code: 201, success_status: false, response: "params are missing", result: data

            })
            
            
        } catch (error) {
            console.error("--- 500 error :", error);
            return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
        }
           
};

exports.getusermessage = async (req) => {
    
    try {
            if(req.params.N_T_M_User_ID)
            {
                let page = parseInt(req.query.Page);
                let limit = parseInt(req.query.Limit);
            
                let offset = (page - 1) * limit;

                let query_builder = {
                    N_T_M_User_ID : req.params.N_T_M_User_ID,
                    Offset : offset,
                    Limit : limit
                };

                const data = await Query.getusermessage(query_builder);
                return data;
            }

            return({

                status_code: 201, success_status: false, response: "params are missing", result: data
            })
            
            
        } catch (error) {
            console.error("--- 500 error :", error);
            return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
        }
           
};

exports.getlocationusermessage = async (req) => {
    
    try {
            if(req.params.N_T_M_LocationBusiness_ID && req.params.N_T_M_User_ID)
            {
                let page = parseInt(req.query.Page);
                let limit = parseInt(req.query.Limit);
            
                let offset = (page - 1) * limit;

                let query_builder = {
                    N_T_M_LocationBusiness_ID : req.params.N_T_M_LocationBusiness_ID,
                    N_T_M_User_ID : req.params.N_T_M_User_ID,
                    Offset : offset,
                    Limit : limit
                };

                const data = await Query.getlocationusermessage(query_builder);
                return data;
            }

            return({

                status_code: 201, success_status: false, response: "params are missing", result: data
                    
            })
                
            
        } catch (error) {
            console.error("--- 500 error :", error);
            return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
        }
           
};

exports.getlocationmessage = async (req) => {

    try {
            if(req.params.N_T_M_LocationBusiness_ID)
            {
                let page = parseInt(req.query.Page);
                let limit = parseInt(req.query.Limit);
            
                let offset = (page - 1) * limit;

                let query_builder = {
                    N_T_M_LocationBusiness_ID : req.params.N_T_M_LocationBusiness_ID,
                    Offset : offset,
                    Limit : limit
                };

                const data = await Query.getlocationmessage(query_builder);
                return data;
            }
           
        } catch (error) {
            console.error("--- 500 error :", error);
            return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
        }
           
}

exports.deletemessage = async (req) =>{

    try{

        if(req.body)
        {
            let query_builder = {
                N_T_T_MessageDt_ID : parseInt(req.params.N_T_T_MessageDt_ID),
                N_T_T_MessageHd_ID : parseInt(req.params.N_T_T_MessageHd_ID)
            };

            let data = await Query.deletemessage(query_builder);
            return data;

        }
       
        return ({ status_code: 202, success_status: false, response: "Params missing" });

        } catch (error) {
        console.error("--- 500 error :", error);
        return ({ status_code: 500, success_status: false, response: "Internal Server Error", result: error });
    }
};

