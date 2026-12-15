
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];  //take the token from the authorization header (request header) and split it to get the token value

    if (!token) {
      return res.status(401).json({
        message: "Not authorized, token missing",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET); //verify the token using the secret key from the environment variables

    req.user = decoded.id;  //store the decoded user ID in the request object for further use in the route handlers

    next();  //call the next middleware function in the stack
  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = protect;
