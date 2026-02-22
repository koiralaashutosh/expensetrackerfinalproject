import { NextFunction, Response, Request } from "express";
import jwt from "jsonwebtoken";

const auth = (req: Request, res: Response, next: NextFunction) => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) {
    return res.status(401).json({
      error: "Authorization failed",
    });
  }

  const token = authorizationHeader.split("Bearer ")[1];

  try {
    const decoded: any = jwt.verify(token, process.env.secretKey!);
    req.user = decoded;
  } catch {
    return res.status(401).json({
      error: "Invalid Token",
    });
  }

  next();
};

export default auth;
