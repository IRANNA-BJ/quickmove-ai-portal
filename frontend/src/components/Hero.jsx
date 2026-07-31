import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-slate-100">
      <div className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <div>

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            AI Powered Relocation Platform
          </span>

          <h1 className="text-6xl font-bold text-gray-900 mt-8 leading-tight">
            Transform
            <br />
            Relocation
            <br />
            Operations
          </h1>

          <p className="mt-8 text-xl text-gray-600 leading-9">
            Manage customer onboarding, apartment recommendations,
            documentation, relocation tracking, AI risk analysis,
            and operations from one intelligent dashboard.
          </p>

          <div className="mt-10 flex gap-5">

            <Link to="/register">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition">
                Get Started
              </button>
            </Link>

            <Link to="/login">
              <button className="border border-gray-300 px-8 py-4 rounded-xl hover:bg-white transition">
                Watch Demo
              </button>
            </Link>

          </div>

        </div>

        {/* RIGHT */}

        <div className="bg-white rounded-3xl shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-xl font-bold">
              AI Operations Dashboard
            </h2>

            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
              Live
            </span>

          </div>

          <div className="grid grid-cols-2 gap-5">

            <div className="bg-blue-50 rounded-2xl p-5">
              <p className="text-gray-500">Customers</p>
              <h3 className="text-3xl font-bold mt-2">128</h3>
            </div>

            <div className="bg-green-50 rounded-2xl p-5">
              <p className="text-gray-500">Completed</p>
              <h3 className="text-3xl font-bold mt-2">104</h3>
            </div>

            <div className="bg-orange-50 rounded-2xl p-5">
              <p className="text-gray-500">Pending Docs</p>
              <h3 className="text-3xl font-bold mt-2">18</h3>
            </div>

            <div className="bg-red-50 rounded-2xl p-5">
              <p className="text-gray-500">Moves Today</p>
              <h3 className="text-3xl font-bold mt-2">9</h3>
            </div>

          </div>

          <div className="mt-8">

            <h3 className="font-semibold mb-4">
              Recent Activity
            </h3>

            <div className="space-y-3">

              <div className="flex justify-between bg-gray-50 rounded-xl p-3">
                <span>Apartment Approved</span>
                <span className="text-green-600">Done</span>
              </div>

              <div className="flex justify-between bg-gray-50 rounded-xl p-3">
                <span>Documents Verified</span>
                <span className="text-green-600">Done</span>
              </div>

              <div className="flex justify-between bg-gray-50 rounded-xl p-3">
                <span>Packers Assigned</span>
                <span className="text-orange-600">Pending</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;