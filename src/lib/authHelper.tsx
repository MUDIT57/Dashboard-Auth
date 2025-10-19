import { User } from "../types/users";

const STORAGE_KEY = "loggedInUsers";

const allUsers:User[]=[];

export function getUsers() {
//   const users = localStorage.getItem(STORAGE_KEY);
//   if (!users) return [];
//   return JSON.parse(users);
}

export function addUser(name: string, password: string) {
//   let allUsers: User[] = getUsers();
  allUsers.push({ name, password });
//   localStorage.setItem(STORAGE_KEY, JSON.stringify(allUsers));
  console.log(allUsers);
}

export function findUser(name:string,password:string){
    // const allUsers:User[]=getUsers();
    const check= allUsers.find((user)=>user.name===name && user.password===password);
    // console.log(check);
    return check;
}
