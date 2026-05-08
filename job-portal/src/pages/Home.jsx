import JobCard from "../components/JobCard";

function Home({ jobs, deleteJob, editJob }) {
  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold text-center mb-6">
        Available Jobs
      </h1>

      <div className="grid md:grid-cols-3 gap-5">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            deleteJob={deleteJob}
            editJob={editJob}
            
          />
        ))}
      </div>
    </div>
  );
}

export default Home;