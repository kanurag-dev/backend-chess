require('dotenv').config();
const jwt=require('jsonwebtoken');

const JWT_SECRET=process.env.JWT_SECRET;
const JWT_EXPIRES_IN=process.env.JWT_EXPIRES_IN || '7d';
if(!JWT_SECRET){
    throw new Error("missing required environment variable :jwt_secret");
}

function signToken(userId){
    return jwt.sign(
        {sub:userId},JWT_SECRET,{expiresIn:JWT_EXPIRES_IN}
    );
}

function verifyToken(token){
    return jwt.verify(token,JWT_SECRET);
}

module.exports={signToken,verifyToken};