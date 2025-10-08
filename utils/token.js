import jwt from "jsonwebtoken"

const genToken = async (user) => {
    try{
        const token = await jwt.sign({userId: user._id},process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })
        return token



    }catch(error){
        console.log(error)

    }

}

export default genToken;