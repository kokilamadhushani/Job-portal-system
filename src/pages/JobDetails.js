import React from 'react';
import { useParams } from 'react-router-dom';

const JobDetails = () => {
  const { id } = useParams();

  return (
    <div>
      <h2>Job Details - ID: {id}</h2>
      
    </div>
  );
};

export default JobDetails;