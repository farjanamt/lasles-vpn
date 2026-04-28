import Image from "next/image";
import { Camera } from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-100   py-40 pb-8 ">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Left */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Image src="/Logo.svg" alt="LaslesVPN" width={96} height={64} />
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              <span className="font-semibold text-gray-700 dark:text-gray-200">
                LaslesVPN
              </span>{" "}
              is a private virtual network that has unique features and has high
              security.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              <button className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200">
                <FaFacebookF size={16} />
              </button>

              <button className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200">
                <FaTwitter size={16} />
              </button>

              <button className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200">
                <Camera size={16} />
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-4">©2020LaslesVPN</p>
          </div>

          {/* Product */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">
              Product
            </h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Download</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Pricing</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Locations</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Server</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Countries</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Blog</a></li>
            </ul>
          </div>

          {/* Engage */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">
              Engage
            </h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">LaslesVPN ?</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Tutorials</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">About Us</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Terms of Service</a></li>
            </ul>
          </div>

          {/* Earn Money */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-gray-900 dark:text-white text-sm">
              Earn Money
            </h4>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Affiliate</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-red-500">Become Partner</a></li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}


