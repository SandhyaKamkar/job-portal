import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddJob from "./pages/AddJob";
import EditJob from "./pages/EditJob";

function App() {

  const navigate = useNavigate();

  const [appliedCount, setAppliedCount] = useState(0);

  const [jobs, setJobs] = useState([
  {
    id: 1,
    title: "MERN Stack Developer",
    industry: "IT",
    payscale: "6 LPA",
    experience: "2 Years",
    date: "2026-05-20",
  },

  {
    id: 2,
    title: "Frontend React Developer",
    industry: "Software",
    payscale: "5 LPA",
    experience: "1 Year",
    date: "2026-06-10",
  },

  {
    id: 3,
    title: "Python Full Stack Developer",
    industry: "Technology",
    payscale: "7 LPA",
    experience: "3 Years",
    date: "2026-07-15",
  },

  {
    id: 4,
    title: "Data Analyst",
    industry: "Analytics",
    payscale: "4.5 LPA",
    experience: "1 Year",
    date: "2026-06-25",
  },

  {
    id: 5,
    title: "UI/UX Designer",
    industry: "Design",
    payscale: "5.5 LPA",
    experience: "2 Years",
    date: "2026-08-01",
  },

  {
    id: 6,
    title: "Java Developer",
    industry: "Software",
    payscale: "6.5 LPA",
    experience: "2 Years",
    date: "2026-07-30",
  },

  {
    id: 7,
    title: "Cyber Security Analyst",
    industry: "Security",
    payscale: "8 LPA",
    experience: "3 Years",
    date: "2026-09-12",
  },

  {
    id: 8,
    title: "Cloud Engineer",
    industry: "Cloud Computing",
    payscale: "9 LPA",
    experience: "4 Years",
    date: "2026-10-05",
  },

  {
    id: 9,
    title: "AI/ML Engineer",
    industry: "Artificial Intelligence",
    payscale: "10 LPA",
    experience: "3 Years",
    date: "2026-11-18",
  },

  {
    id: 10,
    title: "Full Stack Developer",
    industry: "IT",
    payscale: "7.5 LPA",
    experience: "2 Years",
    date: "2026-12-01",
  },
]);

  // Add Job
  const addJob = (job) => {
    setJobs([...jobs, { ...job, id: Date.now() }]);
    navigate("/");
  };

  // Delete Job
  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  // Apply Job
  const applyJob = () => {
    setAppliedCount(appliedCount + 1);
  };

  // Update Job
  const updateJob = (updatedJob) => {

    setJobs(
      jobs.map((job) =>
        job.id === updatedJob.id
          ? updatedJob
          : job
      )
    );

    navigate("/");
  };

  return (
    <>
      <Navbar appliedCount={appliedCount} />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              jobs={jobs}
              deleteJob={deleteJob}
              applyJob={applyJob}
            />
          }
        />

        <Route
          path="/add"
          element={<AddJob addJob={addJob} />}
        />

        <Route
          path="/edit/:id"
          element={
            <EditJob
              jobs={jobs}
              updateJob={updateJob}
            />
          }
        />

      </Routes>
    </>
  );
}

export default App;