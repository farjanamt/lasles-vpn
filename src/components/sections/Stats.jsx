import { Users, MapPin, Server } from "lucide-react";

const STATS = [
  {
    icon: <Users className="w-5 h-5 text-red-500" />,
    value: "90+",
    label: "Users",
  },
  {
    icon: <MapPin className="w-5 h-5 text-red-500" />,
    value: "30+",
    label: "Locations",
  },
  {
    icon: <Server className="w-5 h-5 text-red-500" />,
    value: "50+",
    label: "Servers",
  },
];

export default function Stats() {
  return (
    <section className="bg-white dark:bg-gray-900 py-10 md:py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-gray-700 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col md:flex-row items-center justify-center md:justify-start text-center md:text-left gap-4 px-6 md:px-10 py-6 md:py-8"
            >
              <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                {stat.icon}
              </div>

              <div>
                <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}