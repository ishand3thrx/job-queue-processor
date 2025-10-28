# ⚙️ Job Queue Processor

A lightweight and efficient concurrent job queue service with automatic retries and dynamic concurrency control.

---

## 🚀 Features

- ✅ FIFO job processing
- ✅ Configurable concurrency limit
- ✅ Auto retry on failure (max 2 retries)
- ✅ Job cancellation support
- ✅ Runtime concurrency update
- ✅ RESTful API for full control

---

## ⚡ Quick Start

### Install dependencies
```bash
npm install
```

### Start server
```bash
npm start
```

Server runs on:  
**http://localhost:3000**

---

## 🔌 API Endpoints

### ➕ Add Job
**POST** `/api/job`  
Creates a job with a simulated workload

**Response**
```json
{
  "success": true,
  "jobId": 1
}
```

---

### 📊 Get Queue Status
**GET** `/api/status`

**Response**
```json
{
  "pendingJobs": 5,
  "runningJobs": 3,
  "completedJobs": 10,
  "failedJobs": 1,
  "maxConcurrency": 3
}
```

---

### ❌ Cancel Job
**DELETE** `/api/job/:id`

**Response**
```json
{
  "success": true,
  "message": "Job cancelled"
}
```

---

### 🔁 Update Concurrency
**POST** `/api/config`

**Body**
```json
{
  "maxConcurrency": 5
}
```

**Response**
```json
{
  "success": true,
  "message": "Concurrency updated"
}
```

---

## 🧠 Architecture Overview

| Component | Responsibility |
|----------|----------------|
| **JobQueue** | Manages job scheduling, concurrency, retries |
| **Express API** | HTTP interface to interact with the queue |
| **Retry Logic** | Automatic rescheduling with exponential backoff |
| **State Tracking** | pending → running → completed/failed |

---

## 🔄 Job Lifecycle

```
 ┌─────────┐     enqueue     ┌──────────┐
 │ Pending │ ──────────────► │ Running  │
 └─────────┘                 └────┬─────┘
                                  │ success
                                  ▼
                              ┌──────────┐
                              │ Complete │
                              └──────────┘

                 failure ▲
                         │ max retries not reached
                         │
                         └──── retry (backoff)
                                 |
                                 ▼
                              Pending
```

---

## 🎯 Why This Exists

This project provides a clean and educational demonstration of:

- Concurrency management
- Queue scheduling
- Retry + backoff strategy
- Robust API-driven job control

Perfect for backend system design learning, interview preparation, or extending into production-grade distributed workers.

---

### ❤️ Want enhancements?

I can add next:

- Dashboard UI with live worker status
- Redis-backed job persistence
- Priority queueing
- Graceful worker scaling
- WebSockets for live updates

