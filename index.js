// import json server
const jsonServer=require("json-server")
// create server for running json file
const RBServer=jsonServer.create()
// setup path for json file
const router=jsonServer.router("db.json")
// create middleware
const middleware=jsonServer.defaults()
// create prt to run the server
const PORT=3000
// use middleware router and port to server
RBServer.use(middleware)
RBServer.use(router)
// run server at given port
RBServer.listen(PORT,()=>{
    console.log(`server stated at port :${PORT}`);
    
})