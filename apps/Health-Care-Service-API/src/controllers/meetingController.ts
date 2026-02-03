import { Request, Response, NextFunction } from "express";
import { AccessToken } from "livekit-server-sdk";
import CheckError from "../util/checkError";

export const getToken = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { participantName, roomName } = req.body;

        if (!participantName || !roomName) {
            return next(new CheckError("Name and room required", 400));
        }

        const token = new AccessToken(
            process.env.LIVEKIT_API_KEY,
            process.env.LIVEKIT_API_SECRET,
            {
                identity: participantName,
                name: participantName,
            }
        );

        token.addGrant({
            roomJoin: true,
            room: roomName,
            canPublish: true,
            canSubscribe: true,
            canPublishData: true,
        });

        const jwt = await token.toJwt();

        res.status(200).json({
            success: true,
            token: jwt,
        });
    } catch (error) {
        next(error);
    }
};
