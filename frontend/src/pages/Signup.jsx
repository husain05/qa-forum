import { useState } from "react";
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { registerUser } from '@/services/authApi'
import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

function Signup() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        role: "User",
    })
    const [confirmPassword, setConfirmPassword] = useState('')

    const handleChange = (event) => {
        const { name, value } = event.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const submitHandler = async (event) => {
        event.preventDefault()
        if (formData.password !== confirmPassword) {
            toast.error('Password does not match');
            return
        }
        try {
            const response = await registerUser(formData)
            toast.success(response.data.message)

            setFormData({
                username: "",
                email: "",
                password: "",
                role: "User",
            });

            navigate('/login')

            setConfirmPassword("");
        }
        catch (error) {
            console.log(error)
            toast.error(error?.response?.data?.message || "Something went wrong");
        }
    }

    return (
        <div className="flex justify-center items-center m-auto min-h-[calc(100vh-64px)]">
            <Card className="w-full max-w-sm  ">
                <CardHeader>
                    <CardTitle className='text-center '>Signup to your account</CardTitle>
                    <CardDescription className='text-center'>
                        Enter your details below to signup with your account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={submitHandler}>
                        <div className="flex flex-col gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    name="email"
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="abc@example.com"
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="username">Username</Label>
                                <Input
                                    name="username"
                                    id="username"
                                    type="text"
                                    placeholder="abc123"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Password</Label>
                                </div>
                                <Input
                                    name="password"
                                    id="password"
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                                </div>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <CardFooter className="flex-col gap-2 px-0">
                                <Button type="submit" className="w-full">
                                    Submit
                                </Button>
                            </CardFooter>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
export default Signup;
