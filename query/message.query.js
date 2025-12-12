var connection = require('../../../config/db.config').connection;
const { result } = require('lodash');
var util = require('util');
const query = util.promisify(connection.query).bind(connection);
// const PrivilegesQuery = require('../../commonAPI/Query/commonAPI.query')



exports.InsertMessage = async (info) => {
    
      try {
     
                let result  = await query('call SP_InsertMessage(?,?,?,?,?,?,?)',[
                    info.N_T_T_MessageHd_ID,
                    info.N_T_M_LocationBusiness_ID,
                    info.N_T_T_ParentMessageDt_ID, 
                    info.N_T_M_Staff_ID,
                    info.N_T_M_User_ID, 
                    info.V_MessageContent,                    
                    info.B_Active
            
            ]);
                
                //let data = JSON.parse(JSON.stringify(result[0]));
                              
                    return ({
                        success_status: true,
                        status_code: 200,
                        response: 'One message created',
                        info: result
                    });     
                   
             
          } catch (error) {
                console.error(error);
                return ({
                 success_status: false, status_code: 400, response: error
                });
          } finally {
                await util.promisify(connection.end).bind(connection);
     
          }
    
    };
     
exports.UpdateMessage = async (info) => {
   
     try {
 
            let result = await query('call SP_UpdateMessage(?,?,?,?,?,?)',[
                    info.N_T_T_MessageDt_ID,
                    info.N_T_T_MessageHd_ID,
                    info.N_T_M_Staff_ID, 
                    info.N_T_M_User_ID, 
                    info.V_MessageContent,
                    info.B_Active]);
                
            // let data = JSON.parse(JSON.stringify(result[0]));
            
                return ({
                    success_status: true,
                    status_code: 200,
                    response: 'One message Updated',
                    info: result
                });
              
          
        } catch (error) {
            console.error(error);
            return ({
                success_status: false, status_code: 400, response: error
            });
        } finally {
            await util.promisify(connection.end).bind(connection);
            
        }

};
                            
exports.getmessage = async (info) => {
    
    try {

            let result  = await query('call SP_GetMessage(?,?,?,?)',[
                        info.N_T_T_MessageHd_ID,
                        info.N_T_M_LocationBusiness_ID,
                        info.Page,
                        info.Limit
                        ]);
                
            let data = JSON.parse(JSON.stringify(result[0]));

                return ({
                    success_status: true,
                    status_code: 200,
                    response: 'Messages Successfully fetched',
                    info: data
                });
               
    
      
        } catch (error) {
            console.error(error);
            return ({
                success_status: false, status_code: 400, response: error
            });
    } finally {
        await util.promisify(connection.end).bind(connection);
    }

};

exports.getusermessage = async (info) => {
    
    try {
      
            let result  = await query('call SP_GetUserMessage(?,?,?)',[
                info.N_T_M_User_ID,
                info.Page,
                info.Limit
            ]);
            
            let data = JSON.parse(JSON.stringify(result[0]));
            
            return ({
                success_status: true,
                status_code: 200,
                response: 'Messages Successfully fetched',
                info: data
                    
            });   
      
        } catch (error) {
            console.error(error);
            return ({
                success_status: false, status_code: 400, response: error
            });
    } finally {
        await util.promisify(connection.end).bind(connection);
    }

};

exports.getlocationusermessage = async (info) => {
    
    try {
        
            let result  = await query('call SP_GetLocationUserMessage(?,?,?,?)',[
                info.N_T_M_LocationBusiness_ID,
                info.N_T_M_User_ID,
                info.Page,
                info.Limit
            ]);
            
            let data = JSON.parse(JSON.stringify(result[0]));

           return ({
                success_status: true,
                status_code: 200,
                response: 'Messages Successfully fetched',
                info: data
                    
            });
                 
        } catch (error) {
            console.error(error);
            return ({
                success_status: false, status_code: 400, response: error
            });
    } finally {
        await util.promisify(connection.end).bind(connection);
    }

};

exports.getlocationmessage = async (info) => {

    try {
        
            let result  = await query('call SP_GetLocationMessage(?,?,?)',[
                info.N_T_M_LocationBusiness_ID,
                info.Page,
                info.Limit
            ]);
            
            let data = JSON.parse(JSON.stringify(result[0]));

                return ({
                    success_status: true,
                    status_code: 200,
                    response: 'Messages Successfully fetched',
                    info: data
                });               
      
        } catch (error) {
            console.error(error);
            return ({
                success_status: false, status_code: 400, response: error
            });
    } finally {
        await util.promisify(connection.end).bind(connection);
    }

}


exports.deletemessage = async (info) => {

    try {

           await query('call SP_DeleteMessage(?,?)',[   
                info.N_T_T_MessageDt_ID,
                info.N_T_T_MessageHd_ID
            ]);
            
            // let data = JSON.parse(JSON.stringify(result[0]));
            return ({
                success_status: true,
                status_code: 200,
                response: `Successfully deleted message`
                
            }); 
           
        }
            
        catch (error) {
            console.error(error);
            return ({
                success_status: false, status_code: 400, response: error
            });
        } finally {
            await util.promisify(connection.end).bind(connection);
        }

}
          

