const Register = () => {
    return (
        <div className="flex min-h-screen">
            <div className="flex flex-1 flex-col justify-center px-8 py-12 lg:flex-none lg:px-24 xl:px-32 bg-white">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div>
                        <h2 className="mt-8 text-3xl font-bold tracking-tight text-gray-900">Sign in to your library</h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Access your collection and AI-powered recommendations.
                        </p>
                    </div>

                    <div className="mt-10">
                        <form action="#" method="POST" className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-900">Email address</label>
                                <div className="mt-2">
                                    <input id="email" name="email" type="email" autoComplete="email" required 
                                        className="block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-magic-violet sm:text-sm"/>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-900">Password</label>
                                <div className="mt-2">
                                    <input id="password" name="password" type="password" autoComplete="current-password" required 
                                        className="block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-magic-violet sm:text-sm"/>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-magic-violet focus:ring-magic-violet"/>
                                    <label htmlFor="remember-me" className="ml-3 block text-sm leading-6 text-gray-700">Remember me</label>
                                </div>
                                <div className="text-sm">
                                    <a href="#" className="font-semibold text-magic-violet hover:text-copper">Forgot password?</a>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <div className="text-sm">
                                    <a href="login" className="font-bold text-copper">do you have an account already ?</a>
                                </div>
                            </div>

                            <div>
                                <button type="submit" className="flex w-full justify-center rounded-md bg-magic-violet px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-marble focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-magic-ring-magic-violet transition-colors">
                                    Register
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="relative hidden w-0 flex-1 lg:block">
                {/* todo: 3d preview scene will be replaced */}
                <img className="absolute inset-0 h-full w-full object-cover" 
                    src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000" 
                    alt="Library background"/>
                <div className="absolute inset-0 bg-indigo-900/20 mix-blend-multiply"></div>
            </div>
        </div>
    )
}

export default Register