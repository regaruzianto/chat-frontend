import {z} from 'zod'



export const loginSchema = z.object(
    {
      email : z.string().email({message : "Please enter your email"}),
      password : z.string().min(6, {message : "Password min 6 character"}),
    }
);

export const registerSchema = z.object({
    email : z.string().email({message : "Please enter your email"}),
    username : z.string().min(4, {message : "Username min 4 character"}),
    password : z.string().min(6, {message : "Password min 6 character"}),
})


export type LoginSchema = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;