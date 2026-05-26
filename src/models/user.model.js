import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
        {
        userName: {
            type: String,
            required: true,
        },
        password: {     
            type: String,
            required: true,
        }
    }
);

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        next(error);
    }
});

userSchema.methods.check_password = async function (pass) {
    try {
        // If the password stored in DB is a bcrypt hash, compare using bcrypt
        if (this.password && /^\$2[ayb]\$/.test(this.password)) {
            return await bcrypt.compare(pass, this.password);
        }
    } catch (error) {
        console.error("Bcrypt compare error:", error);
    }
    // Fallback for legacy plaintext password comparison
    return pass === this.password;
};
userSchema.methods.generateAccessToken = function(){
return jwt.sign({_id: this._id, userName: this.userName}, process.env.ACCESSTOKENSECRET, {expiresIn: "2h"})
}

userSchema.methods.genrateRefreshToken = function(){
    return jwt.sign({_id: this._id, userName: this.userName}, process.env.REFRESHTOKENSECRET, {expiresIn: "1h"})
}



export const User= mongoose.model("users", userSchema);
      
