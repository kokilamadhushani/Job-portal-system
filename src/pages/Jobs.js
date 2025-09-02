import React from 'react'


const Jobs = () => {
  const jobs = [
    { id: 1, title: 'Software Engineer', location: 'Colombo' },
    { id: 2, title: 'UI/UX Designer', location: 'Kandy' },
    { id: 3, title: 'Backend Developer', location: 'Remote' },
  ];

  return (
    <div>
      <h2>Available Jobs</h2>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.location}</p>
          </li>
        ))}
      </ul>
    </div>
 );
};

export default Jobs;
