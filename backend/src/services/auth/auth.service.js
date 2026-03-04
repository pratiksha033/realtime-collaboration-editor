const prisma = require("../../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (data) => {

    const { email, password, name} = data;

    const existingUser = await prisma.user.findUnique({
        where : {email},
    });

    if(existingUser){
        throw new Error("User already exist");
    }
    const hashedPassword = await bcrypt.hash(password, 10);


    const user = await prisma.user.create({
        data: {
            email,
            password : hashedPassword,
            name,
        },
    });
    return user;
};

const loginUser = async (data) => {
    const { email, password} = data;

    const user = await prisma.user.findUnique({
        where: {email},
    });

    if(!user) {
        throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        throw new Error("Invalid password");
    }

    const token = jwt.sign(
        { userId : user.id},
        process.env.JWT_SECRET,
        { expiresIn : "30d"}
    );
    return {user, token};
};

module.exports = {
    registerUser,
    loginUser,
};