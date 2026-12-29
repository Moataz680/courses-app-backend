const setTokenCookie = (res, token) => {

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: Number(process.env.COOKIE_EXPIRE)
    }

    if(!token){
        return res.clearCookie("token",{...options})
    }
    
    return res.cookie("token", token, {...options})
}

module.exports = setTokenCookie