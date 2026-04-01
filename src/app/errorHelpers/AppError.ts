


class AppError extends Error {
    public statusCode: number;

    constructor(statusCode: number, message: string, stack = '') {

        super(message); //throw new Error(message) এর মতো কাজ করবে

        this.statusCode = statusCode;
        if(stack){
            this.stack = stack;

        }else{
            Error.captureStackTrace(this, this.constructor);
        }

    }
}

export default AppError;