"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"

const SignInComponent = () => {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const router = useRouter();

  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }

  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
  }

  const handleGetstartedButton = async () => {
    const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users/signin`, {
      email,
      password
    }, {
      withCredentials: true
    })
    console.log(res.data)
    if (res.data) {
      window.localStorage.setItem("userid", res.data.id)
      router.push('/analyze')
    }
  }

  const handleSignUpclick = () => {
    router.push('/signup')
  }

  return <div className="w-full min-h-screen bg-[#0a0a0a] text-white flex flex-col justify-center items-center">
    <div className="w-full h-full flex max-w-7xl justify-center items-center px-4">
      <div className="w-full max-w-md border border-white/10 rounded-xl bg-white/2 backdrop-blur-sm p-8">
        {/*title */}
        <div className="w-full flex flex-col mb-8 gap-1 justify-center items-center">
          <h1 className="text-2xl font-inter font-semibold text-white">Sign In</h1>
          <h4 className="text-sm text-white/60 text-center">Welcome back. Continue your analysis.</h4>
        </div>

        {/**input boxes */}
        <div className="w-full flex flex-col gap-5">
          <div className="w-full flex flex-col gap-2">
            <label className="text-sm font-inter font-medium text-white/80">Email</label>
            <Input className="border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-white/20" placeholder="Email" onChange={handleEmail} value={email} />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label className="text-sm font-inter font-medium text-white/80">Password</label>
            <Input type="password" className="border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-white/20" placeholder="Password" onChange={handlePassword} value={password} />
          </div>
        </div>

        <Button className="w-full mt-6 bg-white text-black font-medium hover:bg-white/90" onClick={handleGetstartedButton}>Sign In <ArrowRight className="ml-2 h-4 w-4" /> </Button>
        <div className="w-full flex justify-center items-center mt-4">
          <h5 className="text-sm text-white/60">Don&apos;t have an account? <span onClick={handleSignUpclick} className="text-white underline cursor-pointer hover:text-white/80">Sign Up</span></h5>
        </div>
      </div>
    </div>
  </div>
}

export default SignInComponent