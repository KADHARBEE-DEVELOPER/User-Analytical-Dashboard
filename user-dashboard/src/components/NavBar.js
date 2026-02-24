import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-900 border-b border-gray-800">
      <div
        className="max-w-7xl mx-auto 
                   px-4 sm:px-6 lg:px-8 
                   py-3 sm:py-4 lg:py-5"
      >
        <Link href="/">
          <h1
            className="
              text-lg sm:text-xl lg:text-2xl 
              font-bold text-white 
              tracking-wide
              cursor-pointer
              hover:text-indigo-400
              transition-colors duration-300
            "
          >
            My Dashboard
          </h1>
        </Link>
      </div>
      <hr />
    </nav>
  );
}
