const crypto = require("crypto");

const getSecret = () => process.env.JWT_SECRET || "food_delivery_secret_key";

const signToken = (payload) => {
    const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
    const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
    const signature = crypto
        .createHmac("sha256", getSecret())
        .update(`${header}.${body}`)
        .digest("base64url");

    return `${header}.${body}.${signature}`;
};

const verifyToken = (token) => {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [header, body, signature] = parts;
    const expected = crypto
        .createHmac("sha256", getSecret())
        .update(`${header}.${body}`)
        .digest("base64url");

    if (signature !== expected) return null;

    return JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
};

module.exports = { signToken, verifyToken };
