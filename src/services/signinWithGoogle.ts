import { authClient } from "@/lib/auth-client"
import toast from "react-hot-toast"

export const signInWithGoogle = async () =>{
	try{
		await authClient.signIn.social({
			provider:"google"
	})
	} catch(error){
		console.error("Google Sign-In Error:", error)
		toast.error("Google Sign-In Failed")
	}
}