// eslint-disable-next-line @typescript-eslint/no-require-imports
import mongoose = require("mongoose");

export enum Role{
    SUPER_ADMIN = "SUPER_ADMIN",
    ADMIN = "ADMIN",
    USER = "USER",
    GUIDE = "GUIDE"
}


//AUTH PROVIDERS
/**
 * EMAIL, PASSWORD
 * GOOGLE AUTHENTICATION
 */


export interface IAuthProvider {
    provider: string; // e.g., "email", "google", credential
    providerId: string;
}

export enum IsActive {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    BlOCKED = "BLOCKED",
}


export interface IUser {
    name: string;
    email: string;
    password ?: string;
    phone ?: string;
    picture ?: string;
    address ?: string;
    isDeleted ?: string;
    isActive ?: IsActive;
    isVerified ?: string;
    role: Role;
    auths: IAuthProvider[];
    
    bookings ?: mongoose.Types.ObjectId[]; // Array of booking IDs
    guides ?: mongoose.Types.ObjectId[]; // Array of guide IDs
}