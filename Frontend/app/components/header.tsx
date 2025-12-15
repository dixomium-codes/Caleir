import { Link } from "react-router";
export default function NavBar() {
  return (
    <>
      <header className="w-full bg-white dark:bg-gray-950 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center h-16">
            <div className=" flex items-center ">
              <Link to="/">
                
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Caleir
                </h1>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
