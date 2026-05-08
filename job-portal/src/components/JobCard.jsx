import { Link } from "react-router-dom";
import { FaTrash, FaEdit, FaPaperPlane } from "react-icons/fa";

function JobCard({ job, deleteJob, editJob, applyJob }) {
  return (
    <div className="border rounded-xl shadow-lg p-5 bg-white hover:shadow-2xl transition duration-300">
      <h2 className="text-2xl font-bold text-blue-600">{job.title}</h2>

      <p className="mt-2">
        <span className="font-bold">Industry:</span> {job.industry}
      </p>

      <p>
        <span className="font-bold">Payscale:</span> {job.payscale}
      </p>

      <p>
        <span className="font-bold">Experience:</span> {job.experience}
      </p>

      <p>
        <span className="font-bold">Joining Date:</span> {job.date}
      </p>

      <div className="mt-5 flex gap-3 flex-wrap">
        {/* Apply Button */}
        <button
          onClick={(e) => {
            // Disable button
            e.currentTarget.disabled = true;

            setTimeout(() => {
              alert("Application Submitted Successfully");

              // Enable button again
              e.currentTarget.disabled = false;
            }, 2000);
          }}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FaPaperPlane />
          Apply
        </button>

        {/* Edit Button */}
        <Link
          to={`/edit/${job.id}`}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FaEdit />
          Edit
        </Link>
        {/* Delete Button */}
        <button
          onClick={() => deleteJob(job.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FaTrash />
          Delete
        </button>
      </div>
    </div>
  );
}

export default JobCard;
