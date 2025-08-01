const express = require('express');
const { userModel } = require('./model');
const { Keypair } = require('@solana/web3.js');
const jwt = require('jsonwebtoken');


const app = express();
app.use(express.json());
const JWT_SECRET = '123456789987654321';

app.post("/api/v1/signup",async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    // validate the input ,if the use already exists then return 
    
    const keypair = new Keypair();
    await userModel.create({
        username,
        password
        publicKey: keypair.publicKey.toString(),    
        privateKey: keypair.secretKey.toString()
    })
    res.json({
        message:keypair.publicKey.toString()
    })
});
app.post("/api/v1/signin",async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const user = await userModel.findOne({
        username:username,
        password:password
    });
    if(user){
        const token = jwt.sign({
            username:username,
            publicKey:user.publicKey
        }, JWT_SECRET);
        res.json({
            message:"sign in success",
            token:token
        })
    }
    else{
        res.status(403).json({
            message:"Invalid username or password"
        })
    }
    
    });
app.post("/api/v1/txn/sign", (req, res) => {
    res.json({
        message:"sign in success"
    })
});
app.get("/api/v1/txn", (req, res) => {
    res.json({
        message:"sign in success"
    })
});

app.listen(3000);