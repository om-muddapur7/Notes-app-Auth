const jwt = require("jsonwebtoken")

function authMiddleware(req, res, next){
     const token = req.headers.token;
        if(!token){
            res.status(403).send({
                message: "Not signed in"
            })
            return;
        }
    
        const decoded = jwt.verify(token, "om123")
        const username = decoded.username
    
        if(!username){
            res.status(403).json({
                message: "Malformed token"
            })
            return;
        }

        req.username = username

        next();
}

module.exports = {
    authMiddleware
}