import { EyeOff } from 'lucide-react';
import rectangle from "../../assets/img/Rectangle 77-1.png"
const Signup = () => {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-white p-4 md:p-8">
        <div className="max-w-6xl w-full flex flex-col md:flex-row gap-8 items-center">

          <div className="w-full md:w-1/2 relative rounded-[40px] overflow-hidden h-[400px] md:h-[700px]"  >


            <div className="absolute bottom-12 left-12 text-white z-10 max-w-md">
              <h2 className="text-4xl font-bold mb-2 leading-tight">Lorem Ipsum is simply</h2>
              <p className="text-xl opacity-90">Lorem Ipsum is simply</p>
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" style={{ backgroundImage: `url(${rectangle})` }}></div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col items-center px-4 lg:px-20">
            <div className="w-full max-w-md">
              <p className="text-center text-[#2F327D] mb-8 text-lg font-medium">Welcome to lorem..!</p>

              <div className="flex bg-[#E9F8F8] p-1 rounded-full mb-8">
                <button className="flex-1 py-3 px-6 rounded-full text-[#696984] font-medium">Login</button>
                <button className="flex-1 py-3 px-6 rounded-full bg-[#49BBBD] text-white font-medium">Register</button>
              </div>

              <p className="text-[#696984] text-center mb-10 text-sm leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>

              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="block text-[#2F327D] font-medium ml-2">Email Address</label>
                  <input
                    type="text"
                    placeholder="Enter your Email Address"
                    className="w-full px-8 py-4 rounded-full border border-[#49BBBD]/30 focus:outline-none focus:border-[#49BBBD] focus:ring-2 focus:ring-[#49BBBD]/10 placeholder:text-gray-300 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[#2F327D] font-medium ml-2">User name</label>
                  <input
                    type="text"
                    placeholder="Enter your User name"
                    className="w-full px-8 py-4 rounded-full border border-[#49BBBD]/30 focus:outline-none focus:border-[#49BBBD] focus:ring-2 focus:ring-[#49BBBD]/10 placeholder:text-gray-300 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[#2F327D] font-medium ml-2">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="Enter your Password"
                      className="w-full px-8 py-4 rounded-full border border-[#49BBBD]/30 focus:outline-none focus:border-[#49BBBD] focus:ring-2 focus:ring-[#49BBBD]/10 placeholder:text-gray-300 transition-all"
                    />
                    <button type="button" className="absolute right-8 top-1/2  text-gray-400 hover:text-[#49BBBD]">
                      <EyeOff size={20} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm px-2">
                  <label className="flex items-center gap-3 text-[#696984] cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#49BBBD] focus:ring-[#49BBBD]" />
                    <span className="group-hover:text-[#49BBBD] transition-colors">Remember me</span>
                  </label>
                  <a href="#" className="text-[#2F327D] hover:text-[#49BBBD] transition-colors font-medium">Forgot Password?</a>
                </div>

                <div className="pt-6 flex justify-end">
                  <button className="w-full md:w-44 bg-[#49BBBD] hover:bg-[#3da9ab] text-white py-4 rounded-full font-bold shadow-lg shadow-[#49BBBD]/20 transition-all active:scale-95">
                    Register
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Signup