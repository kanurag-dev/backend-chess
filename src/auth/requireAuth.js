const {verifyToken}=require('./token');

function requireAuth(req,res,next){
  const header=req.get('Authorization')||'';
  if(!header.startsWith('Bearer ')){
    return res.status(401).json({message:'Missing or malformed token'});

  }
  const token=header.slice('Bearer '.length).trim();
  try{
    const payload=verifyToken(token);
    req.userId=payload.sub;
    return next();
  }catch(err){
    return res.status(401).json({ message: 'Invalid or expired token' });

  }
}

module.exports={requireAuth};