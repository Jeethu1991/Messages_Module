module.exports = app => {

      const Api = require("../controllers/message.controllers");

      /********************************** Used to delete message ********************* */
         app.delete("/api/message/delete/:N_T_T_MessageDt_ID/:N_T_T_MessageHd_ID", Api.deletemessage);
           /**
            * 
            *  @swagger
            * 
            *   
            *  /api/message/delete/{N_T_T_MessageDt_ID}/{N_T_T_MessageHd_ID}:
            * 
            *    delete:
            *       description:
            *         - Use to delete the message
            *       summary:
            *         - Use to delete the message
            *       tags:
            *         - Message Module
            *       produces:
            *         - application/json
            *       parameters:
            *         - in: header
            *           name: Content-Type
            *           type: string
            *           value: multipart/form-data
            *           required: true
            * 
            *         - name: N_T_T_MessageDt_ID
            *           in: path
            *           required: true
            *           type: integer
            *           example:
            *              N_T_T_MessageDt_ID: 3
            * 
            *         - name: N_T_T_MessageHd_ID
            *           in: path
            *           required: true
            *           type: integer
            *           example:
            *              N_T_T_MessageHd_ID: 3
            *           
            *       responses:
            *         200:
            *           description:Success
            * 
            */ 
    
     /********************************** Used to Get the location message ********************* */
         app.get("/api/getlocationmessage/:N_T_M_LocationBusiness_ID", Api.getlocationmessage);
           /**
            * 
            *  @swagger
            * 
            *  /api/getlocationmessage/{N_T_M_LocationBusiness_ID}:
            * 
            *     get:
            *        description:
            *          - Use to get the location message
            *        summary:
            *          - Use to get the location message
            *        tags:
            *          - Message Module
            *        produces:
            *          - application/json
            *        parameters:
            *          - in: header
            *            name: Content-Type
            *            type: string
            *            value: multipart/form-data
            *            required: true
            * 
            *          - name: N_T_M_LocationBusiness_ID
            *            in: path
            *            required: true
            *            type: integer
            *            example:
            *              N_T_M_LocationBusiness_ID: 274
            * 
            * 
            *          - name: Page
            *            in: query
            *            required: true
            *            type: integer
            *            example:
            *              Page: 1
            *
            *          - name: Limit
            *            in: query
            *            required: true
            *            type: integer
            *            example:
            *              Limit: 1
            * 
            * 
            * 
            *        responses:
            *          200:
            *            description:Success
            * 
            * 
            */ 
     

     /********************************** Used to Get location user message ********************* */

        app.get("/api/getlocationusermessage/:N_T_M_LocationBusiness_ID/:N_T_M_User_ID", Api.getlocationusermessage);
          /**
           *  @swagger
           * 
           *  /api/getlocationusermessage/{N_T_M_LocationBusiness_ID}/{N_T_M_User_ID}:
           * 
           *     get:
           *        description:
           *          - Use to get the location user message
           *        summary:
           *          - Use to get the location user message
           *        tags:
           *          - Message Module
           *        produces:
           *          - application/json
           *        parameters:
           *          - in: header
           *            name: Content-Type
           *            type: string
           *            value: multipart/form-data
           *            required: true
           * 
           *          - name: N_T_M_LocationBusiness_ID
           *            in: path
           *            required: true
           *            type: integer
           *            example:
           *               N_T_M_LocationBusiness_ID: 274
           * 
           *          - name: N_T_M_User_ID
           *            in: path
           *            required: true
           *            type: integer
           *            example:
           *               N_T_M_User_ID: 552
           * 
           *          - name: Page
           *            in: query
           *            required: true
           *            type: integer
           *            example:
           *              Page: 1
           * 
           *          - name: Limit
           *            in: query
           *            required: true
           *            type: integer
           *            example:
           *              Limit: 1
           * 
           *        responses:
           *          200:
           *            description:Success
           * 
           */

     /********************************** Used to Get user message ********************* */

        app.get("/api/getusermessage/:N_T_M_User_ID", Api.getusermessage);
          /**
           *  @swagger
           * 
           *  /api/getusermessage/{N_T_M_User_ID}:
           * 
           *    get:
           *       description:
           *         - Use to get the user message  
           *       summary:
           *         - Use to get the user message
           *       tags:
           *         - Message Module
           *       produces:
           *         - application/json
           *       parameters:
           *         - in: header
           *           name: Content-Type
           *           type: string
           *           value: multipart/form-data 
           *   
           *         - name: N_T_M_User_ID
           *           in: path
           *           required: true
           *           type: integer
           *           example:
           *              N_T_M_User_ID: 552
           * 
           *         - name: Page
           *           in: query
           *           required: true
           *           type: integer
           *           example:
           *             Page: 1
           * 
           *         - name: Limit
           *           in: query
           *           required: true
           *           type: integer
           *           example:
           *             Limit: 1
           * 
           *       responses:
           *          200:
           *            description:Success
           */

      /********************************** Used to Get a message ********************* */
       app.get("/api/getmessage/:N_T_T_MessageHd_ID/:N_T_M_LocationBusiness_ID", Api.getmessage);
          /** 
            * 
            * @swagger
            *
            *  /api/getmessage/{N_T_T_MessageHd_ID}/{N_T_M_LocationBusiness_ID}:
            * 
            *   get:
            *     description:
            *       - Use to get the message
            *     summary:
            *       - Use to get the message
            *     tags:
            *       - Message Module
            *     produces:
            *       - application/json
            *     parameters:
            *       - in: header
            *         name: Content-Type
            *         type: string
            *         value: multipart/form-data
            *         required: true
            * 
            *       - name: N_T_T_MessageHd_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_T_MessageHd_ID: 2
            * 
            * 
            *       - name: N_T_M_LocationBusiness_ID
            *         in: path
            *         required: true            
            *         type: integer
            *         example:
            *           N_T_M_LocationBusiness_ID: 274
            * 
            *       - name: Page
            *         in: query
            *         required: true
            *         type: integer
            *         example:
            *           Page: 1
            * 
            *       - name: Limit
            *         in: query
            *         required: true
            *         type: integer
            *         example:
            *          Limit: 1
            * 
            * 
            *     responses:
            *         200:
            *           description:Success
            */
      
      
          /********************************** Used to update a message ********************* */
      
      
        app.post("/api/update_message/:N_T_T_MessageDt_ID/:N_T_T_MessageHd_ID/:N_T_M_Staff_ID/:N_T_M_User_ID/:V_MessageContent/:B_Active", Api.UpdateMessage);
          /**	
            * @swagger
            *
            *  /api/update_message/{N_T_T_MessageDt_ID}/{N_T_T_MessageHd_ID}/{N_T_M_Staff_ID}/{N_T_M_User_ID}/{V_MessageContent}/{B_Active}:
            *   post:
            *     description:
            *       - Use to update the message
            *     summary:
            *       - Use to update the message
            *     tags:
            *       - Message Module
            *     produces:
            *       - application/json
            *     parameters:
            *       - in: header
            *         name: Content-Type
            *         type: string
            *         value: multipart/form-data
            *         required: true
            * 
            *       - name: N_T_T_MessageDt_ID
            *         in: path      
            *         required: true
            *         type: integer
            *         example:
            *            N_T_T_MessageDt_ID: 3
            * 
            *       - name: N_T_T_MessageHd_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_T_MessageHd_ID: 3        
            * 
            * 
            *       - name: N_T_M_Staff_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_M_Staff_ID: 247
            * 
            *       - name: N_T_M_User_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_M_User_ID: 556
            *
            *       - name: V_MessageContent
            *         in: path
            *         required: true
            *         type: string
            *         example:
            *            message: Hello   
            *     
            *       - name: B_Active
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            B_Active: 1   
            *    
            * 
            *     responses:
            *         200:
            *           description:Success
            */
      
        
            /********************************** Used to create a message ******************** */
      
       app.post("/api/insert_message/:N_T_T_MessageHd_ID/:N_T_M_LocationBusiness_ID/:N_T_T_ParentMessageDt_ID/:N_T_M_Staff_ID/:V_MessageContent/:N_T_M_User_ID/:B_Active", Api.InsertMessage);
           /**
            * @swagger
            * 
            * /api/insert_message/{N_T_T_MessageHd_ID}/{N_T_M_LocationBusiness_ID}/{N_T_T_ParentMessageDt_ID}/{N_T_M_Staff_ID}/{V_MessageContent}/{N_T_M_User_ID}/{B_Active}: 
            *   
            *  post:
            *     description:
            *       - Use to create message
            *     summary:
            *       - Use to create message
            *     tags:
            *       - Message Module
            *     produces:
            *       - application/json
            *     parameters:
            *       - in: header
            *         name: Content-Type
            *         type: string
            *         value: multipart/form-data
            *         required: true
            * 
            *       - name: N_T_T_MessageHd_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_T_MessageHd_ID: 3     
            * 
            *       - name: N_T_M_LocationBusiness_ID
            *         in: path
            *         required: true            
            *         type: integer
            *         example:
            *            N_T_M_LocationBusiness_ID: 274
            * 
            *
            *       - name: N_T_T_ParentMessageDt_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_T_ParentMessageDt_ID: 1
            * 
            *       - name: N_T_M_Staff_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_M_Staff_ID: 247
            * 
            *       - name: N_T_M_User_ID
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            N_T_M_User_ID: 556
            * 
            *       - name: V_MessageContent
            *         in: path
            *         required: true
            *         type: string
            *         example:
            *             message: Hello, Message 1 from Staff 247 to User 1   
            * 
            *       - name: B_Active
            *         in: path
            *         required: true
            *         type: integer
            *         example:
            *            B_Active: 1  
            *       
            *     responses:
            *        200:
            *          description: Success
            */
        
};