const express = require('express');
const JobQueue = require('./queue/JobQueue');
const { router: jobRoutes, initRoutes } = require('./routes/jobRoutes');

const app = express();

app.use(express.json());

const jobQueue = new JobQueue(3);
initRoutes(jobQueue);

app.use('/api', jobRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Job Queue Processor API',
        endpoints: {
            'POST /api/job': 'Add new job',
            'GET /api/status': 'Get queue status',
            'DELETE /api/job/:id': 'Cancel pending job',
            'POST /api/config': 'Update concurrency'
        }
    });
});

module.exports = app;
