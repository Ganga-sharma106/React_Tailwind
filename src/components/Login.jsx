export default function Login() {
    return (

        <div className="h-screen w-full flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-96">

                <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
                    Login
                </h1>

                <form className="space-y-5">
                    <div>
                        <label className="text-gray-700 font-medium">Email</label>
                        <input 
                        type="email"
                        className="w-full mt-1 border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"/>
                    </div>

                    <div>
                        <label className="text-gray-700 font-medium">Password</label>
                        <input 
                        type="passsword"
                        className="w-full mt-1 border border-gray-300 px-3 py-2 runded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your Password" />
                    </div>

                    <button 
  type="submit"
  className="mx-auto bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition block"
>Login</button>
               
                </form>

                <p className="text-center text-sm text-gray-600 mt-4">Don't have an account?
                    <span className="text-blue-600 cursor-pointer hover:underline ml-1">Register</span>
                </p>
            </div>
        </div>
    )
}