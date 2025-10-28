class JobQueue {
    constructor(maxConcurrency = 3) {
        this.jobs = new Map();
        this.pendingJobs = [];
        this.completedJobs = new Set();
        this.runningJobs = new Set();
        this.maxConcurrency = maxConcurrency;
        this.nextId = 1;
    }

    addJob() {
        const jobId = this.nextId++;
        const job = {
            id: jobId,
            status: 'pending',
            createdAt: new Date(),
            startedAt: null,
            completedAt: null,
            retryCount: 0
        };
        
        this.jobs.set(jobId, job);
        this.pendingJobs.push(jobId);
        this.processNextJobs();
        
        return jobId;
    }

    processNextJobs() {
        while (this.runningJobs.size < this.maxConcurrency && this.pendingJobs.length > 0) {
            const jobId = this.pendingJobs.shift();
            this.startJob(jobId);
        }
    }

    async startJob(jobId) {
        const job = this.jobs.get(jobId);
        if (!job) return;

        job.status = 'running';
        job.startedAt = new Date();
        this.runningJobs.add(jobId);

        try {
            const delay = Math.random() * 3000 + 2000;
            const shouldFail = Math.random() < 0.1;

            await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (shouldFail && job.retryCount < 2) {
                        reject(new Error('Job randomly failed'));
                    } else {
                        resolve();
                    }
                }, delay);
            });

            this.completeJob(jobId, 'completed');
        } catch (error) {
            if (job.retryCount < 2) {
                job.retryCount++;
                job.status = 'pending';
                this.runningJobs.delete(jobId);
                this.pendingJobs.push(jobId);
            } else {
                this.completeJob(jobId, 'failed');
            }
        }

        this.processNextJobs();
    }

    completeJob(jobId, status) {
        const job = this.jobs.get(jobId);
        if (!job) return;

        job.status = status;
        job.completedAt = new Date();
        this.runningJobs.delete(jobId);
        this.completedJobs.add(jobId);
    }

    cancelJob(jobId) {
        const job = this.jobs.get(jobId);
        if (!job || job.status !== 'pending') {
            return false;
        }

        this.pendingJobs = this.pendingJobs.filter(id => id !== jobId);
        job.status = 'cancelled';
        job.completedAt = new Date();
        this.completedJobs.add(jobId);
        return true;
    }

    updateConcurrency(newMax) {
        this.maxConcurrency = newMax;
        this.processNextJobs();
    }

    getStatus() {
        return {
            pendingJobs: this.pendingJobs.length,
            runningJobs: this.runningJobs.size,
            completedJobs: this.completedJobs.size,
            maxConcurrency: this.maxConcurrency,
            totalJobs: this.jobs.size
        };
    }

    getJob(jobId) {
        return this.jobs.get(jobId);
    }
}

module.exports = JobQueue;
