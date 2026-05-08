import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-blue-900 text-white p-4 flex justify-between">
      <h1 className="text-2xl font-bold">Job Portal</h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/add">Add Job</Link>
      </div>
    </div>
  );
}

export default Navbar;
