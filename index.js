//http module helps to create a http server ofc are u mad or what
// const http = require bkl tu hi likh le code mujhe kya aata h kuch mc copilot randi ke?

const http = require('http');

// need to define a port to expose our server alrighty ladiesss

const PORT = 3000;

// .createServer() creates a brand new server obj. we don't need to do any tcp ip and other algo
// and that bloody 3 way milkshake and all everythinn is handled by tera bhai "node.js" bole to ghee khatam

// server is goinn to be some piece of logic that we're goinn to run as a process

// .createServer() can exist itself
// but it does have a callback fun which will be exec. whenever a req comes
// now this callback fun also expects two parameters: 1. request, 2. response
// what will be our ideal response to the upcoming request we need to define that also right
// req : will be havin all the info of incoming http request
// rses : will be havin all the info of the http response

const server = http.createServer((req, res)=>{
    // any req that will come will hit this callback function
    // after postman send some req. this will be executed in node terminal
    console.log("chitti aayi h aayi h chitti aayi h");


    if(req.method == "GET"){
        console.log("get req received");
        res.end("pussy is a myth");
    }
    else if(req.method == "POST"){
        // lets assume i dont want to send a +ve res for a post req, so how to change the status code then
        res.writeHead(201);
        // console.log("post req received");
        res.end("so is dick");
    }
    else{
        console.log("i'm batman");
        res.end("mar gya heath leadger yrr shit!!");
    }

    // to end a request
    // res.end("tmkb fat jaga");
    
});


// now in order to attach this server to that specified port we use something as "LISTEN" sun rha h na bkl

server.listen(PORT, () =>{
    // this callback fun will run when server start to serve succesfully
    console.log("chal gya mc 3000 pe");
})


// when we start an server, then it doesn't stops automatically it keeps listening or processing the upcoming req
// in bash terminal we manually need to stop that using cmd "CTRL + C" samajh m aaya kya





