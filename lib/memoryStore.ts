import { User } from "../models/User";

declare global {
  var users: User[] | undefined;
}

if (!global.users || global.users.length === 0) {
  global.users = [
    {
      id: "seed-admin",
      nombre: "Admin Demo",
      email: "admin@demo.com",
      password: "admin123",
      role: "admin",
    },
    {
      id: "seed-user",
      nombre: "Usuario Demo",
      email: "usuario@demo.com",
      password: "usuario123",
      role: "usuario",
    },
  ];
}

export const users = global.users;