import Image from "next/image";
import { Camera } from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100 pt-32 pb-12">
      <div className="max-w-6xl mx-auto px-6">

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          
          {/* LEFT SIDE */}
          <div className="flex flex-col gap-4 text-center md:text-left items-center md:items-start">
            <Image src="/Logo.svg" alt="LaslesVPN" width={120} height={50} />

            <p className="text-sm text-gray-500 leading-7 max-w-[320px]">
              <span className="font-semibold text-gray-700">LaslesVPN</span>{" "}
              is a private virtual network that has unique features and has high
              security.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex items-center justify-center md:justify-start gap-3 mt-2">
              <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-red-500">
                <FaFacebookF size={14} />
              </button>

              <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-red-500">
                <FaTwitter size={14} />
              </button>

              <button className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-red-500">
                <Camera size={14} />
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-4">©2020 LaslesVPN</p>
          </div>

          {/* RIGHT SIDE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center md:text-left">
            
            {/* PRODUCT */}
            <div>
              <h4 className="font-bold text-gray-900 text-sm mb-5">Product</h4>
              <ul className="space-y-3">
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Download</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Pricing</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Locations</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Server</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Countries</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Blog</li>
              </ul>
            </div>

            {/* ENGAGE */}
            <div>
              <h4 className="font-bold text-gray-900 text-sm mb-5">Engage</h4>
              <ul className="space-y-3">
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">LaslesVPN ?</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">FAQ</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Tutorials</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">About Us</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Privacy Policy</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Terms of Service</li>
              </ul>
            </div>

            {/* EARN MONEY */}
            <div>
              <h4 className="font-bold text-gray-900 text-sm mb-5">
                Earn Money
              </h4>
              <ul className="space-y-3">
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Affiliate</li>
                <li className="text-sm text-gray-500 hover:text-black cursor-pointer">Become Partner</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}