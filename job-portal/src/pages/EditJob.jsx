import { useParams } from "react-router-dom";
import { useState } from "react";

function EditJob({ jobs, updateJob }) {

  const { id } = useParams();

  const currentJob = jobs.find(
    (job) => job.id === Number(id)
  );

  const [job, setJob] = useState(currentJob);

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateJob(job);
  };

  return (
    <div className="max-w-lg mx-auto mt-10 shadow-lg p-5 rounded-xl">

      <h1 className="text-2xl font-bold text-center mb-5">
        Edit Job
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          name="title"
          value={job.title}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="industry"
          value={job.industry}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="payscale"
          value={job.payscale}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="experience"
          value={job.experience}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="date"
          name="date"
          value={job.date}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Update Job
        </button>

      </form>
    </div>
  );
}

export default EditJob;