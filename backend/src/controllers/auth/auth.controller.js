const authService = require("../../services/auth/auth.service");

const register = async( req, res) => {
    try {
        const user = await authService.registerUser(req.body);

        res.status(201).json({
            message : "user registered successfully",
            user,
        });
    } catch(error) {
        res.status(400).json({
            error : error.message,
        });

    }
};
const login = async (req, res) =>{
    try{
        const data = await authService.loginUser(req.body);

        res.json({
            message: "login successful",
            token : data.token,
            user: data.user,

        });
    } catch(error) {
        res.status(400).json({
            error: error.message,
        });
    }
};
module.exports = {
    register,
    login,
};