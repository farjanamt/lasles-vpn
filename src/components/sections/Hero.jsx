import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="about"
      className="flex items-center bg-white dark:bg-gray-900 pt-28 md:pt-40 pb-10 md:pb-12"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        
        {/* Left Text */}
        <div className="flex flex-col gap-5 md:gap-6 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            Want anything to be easy with{" "}
            <span className="text-gray-900 dark:text-white font-extrabold">
              LaslesVPN.
            </span>
          </h1>

          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed max-w-md mx-auto md:mx-0">
            Provide a network for all your needs with ease and fun using{" "}
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              LaslesVPN
            </span>{" "}
            discover interesting features from us.
          </p>

          <div className="w-full md:w-auto">
            <Button variant="primary" className="w-full md:w-auto">
              Get Started
            </Button>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="flex justify-center items-center">
          <Image
            src="/Hero.svg"
            alt="Hero Illustration"
            width={600}
            height={500}
            className="w-full max-w-[280px] md:max-w-lg object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}