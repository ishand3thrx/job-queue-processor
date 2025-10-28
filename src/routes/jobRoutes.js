const express = require('express');
const router = express.Router();

let jobQueue;

function initRoutes(queue) {
    jobQueue = queue;
}

router.post('/job', (req, res) => {
    try {
        const jobId = jobQueue.addJob();
        res.status(201).json({
            success: true,
            message: 'Job added to queue',
            jobId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to add job',
            error: error.message
        });
    }
});

router.get('/status', (req, res) => {
    try {
        const status = jobQueue.getStatus();
        res.json({
            success: true,
            status
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to get status',
            error: error.message
        });
    }
});

router.delete('/job/:id', (req, res) => {
    try {
        const jobId = parseInt(req.params.id);
        const cancelled = jobQueue.cancelJob(jobId);
        
        if (cancelled) {
            res.json({
                success: true,
                message: 'Job cancelled',
                jobId
            });
        } else {
            res.status(400).json({
                success: false,
                message: 'Job not found or already running'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to cancel job',
            error: error.message
        });
    }
});

router.post('/config', (req, res) => {
    try {
        const { maxConcurrency } = req.body;
        
        if (!maxConcurrency || maxConcurrency < 1) {
            return res.status(400).json({
                success: false,
                message: 'Invalid maxConcurrency value'
            });
        }

        jobQueue.updateConcurrency(maxConcurrency);
        
        res.json({
            success: true,
            message: 'Concurrency updated',
            maxConcurrency
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update config',
            error: error.message
        });
    }
});

module.exports = { router, initRoutes };
