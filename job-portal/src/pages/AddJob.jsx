import { useState } from "react";

function AddJob({ addJob }) {
  const [job, setJob] = useState({
    title: "",
    industry: "",
    payscale: "",
    experience: "",
    date: "",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addJob(job);

    setJob({
      title: "",
      industry: "",
      payscale: "",
      experience: "",
      date: "",
    });
  };

  return (
    <div className="max-w-lg mx-auto mt-10 shadow-lg p-5 rounded-xl">
      <h1 className="text-2xl font-bold mb-5 text-center">
        Add Job
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={job.title}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="industry"
          placeholder="Industry"
          value={job.industry}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="payscale"
          placeholder="Payscale"
          value={job.payscale}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="number"
          name="experience"
          placeholder="Experience"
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
          Add Job
        </button>
      </form>
    </div>
  );
}

export default AddJob;