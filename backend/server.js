const express = require('express');
const app = express();
const PORT = 5000;

app.get('/jobs', (req, res) => {
  const jobs = [
    { id: 1, title: 'Software Engineer', location: 'Colombo, Sri Lanka' },
    { id: 2, title: 'Frontend Developer', location: 'Remote' },
    { id: 3, title: 'Backend Developer', location: 'Kandy, Sri Lanka' },
  ];
  res.json(jobs);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
