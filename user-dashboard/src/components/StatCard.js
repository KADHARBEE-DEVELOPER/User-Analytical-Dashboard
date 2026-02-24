import Image from "next/image";

export default function StatCard({
  title,
  value = 0,
  growth = "+0%",
  icon,
}) {
  const isPositive = growth.includes("+");

  return (
    <div className="w-[250px] h-[150px] mx-auto bg-[#1e293b] p-5 rounded-2xl border border-gray-800 shadow-md flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      <div className="flex justify-between items-center">
        <h3 className="text-gray-400 text-sm font-medium">
          {title}
        </h3>

        <Image
          src={icon}
          alt={title}
          width={28}
          height={28}
        />
      </div>

      <h2 className="text-2xl font-bold text-white">
        {value.toLocaleString()}
      </h2>

      <p
        className={`text-xs font-medium ${
          isPositive ? "text-green-400" : "text-red-400"
        }`}
      >
        {growth} from last month
      </p>
    </div>
  );
}
