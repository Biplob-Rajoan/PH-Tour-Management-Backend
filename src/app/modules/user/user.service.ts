// import { User, User } from './user.model';
// import { IUser } from "./user.interface";

// const createUser = async (payload: Partial<IUser>) => {

//   const { name, email } = payload;

//   const user = await User.create({
//     name,
//     email,
//   });

//   return user;
// };


// export const UserServices = {
//     createUser
// }



import { User } from './user.model';
import { IUser } from "./user.interface";

const createUser = async (payload: Partial<IUser>) => {

  const { name, email } = payload;

  const user = await User.create({
    name: name as string,
    email: email as string,
  });

  return user;
};

export const UserServices = {
    createUser
}