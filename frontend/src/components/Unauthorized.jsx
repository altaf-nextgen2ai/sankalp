import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 pt-36 pb-10">
      <div className="max-w-2xl w-full bg-white shadow-xl rounded-2xl p-8 md:p-12 text-center">
        
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
            <ShieldAlert size={34} className="text-red-600" />
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          Unauthorized Access Detected
        </h1>

        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
          You are trying to access a section of the platform that is restricted
          based on your current role or permissions.
          <br /><br />
          For security and compliance reasons, access to this area is strictly
          limited. Any attempt to access restricted resources without proper
          authorization is monitored and logged.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-left mb-6">
          <p className="text-sm text-gray-700 mb-2 font-medium">
            Possible reasons:
          </p>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Your account role does not permit access to this page</li>
            <li>Your verification or onboarding steps are incomplete</li>
            <li>You may be logged in with a different account than expected</li>
          </ul>
        </div>

        <p className="text-sm text-gray-500 mb-8">
          If you believe this is a mistake, please contact support or switch to
          an account with the required permissions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
          >
            Go to Home
          </Link>

          <Link
            to="/login"
            className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition"
          >
            Login with Another Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
