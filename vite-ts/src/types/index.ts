export interface User {
    name: string;
    email: string;
    password: string;
    id: string;
}

// export interface Person extends User {
//     salary: number
// } 

// export type User2 = {
//     name: string;
//     email: string;
//     password: string;
//     id: string;
// };

// export type Person2 = User2 & {
//     salary: number
// }

// export const person: Person2 = {
//     name: 'Sem',
//     email: 'sem@mail.ru',
//     password: "1234",
//     id: '4321',
//     salary: 2000
// }