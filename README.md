# Zen Class Programme - MongoDB Design

## 📌 Project Overview

This project is a MongoDB database design for a Zen Class Programme.  
It manages users, mentors, topics, tasks, attendance, company drives, and CodeKata progress.

The project demonstrates:

- MongoDB schema design
- One-to-Many and Many-to-Many relationships
- Aggregation pipelines
- Date-based queries
- Lookup operations

---

## 📂 Collections

1. Users
2. Mentors
3. Topics
4. Tasks
5. Attendance
6. Codekata
7. Company Drives

---

## 🛠 Tech Stack

- MongoDB
- MongoDB Aggregation Framework

---

## 📊 Database Design

### Users

- name
- email
- batch
- mentor_id
- codekata_problems_solved

### Mentors

- name
- email
- batch

### Topics

- topic
- date

### Tasks

- user_id
- task
- assignedDate

### Attendance

- userId
- date
- status (Present / Absent)

### Company Drives

- company
- drive_date
- role
- students_appeared (array of user IDs)
- status (Selected / Rejected)

---

## 🔍 Queries Implemented

### 1. Topics and Tasks taught in October

Fetch topics and tasks between 01-Oct-2020 and 31-Oct-2020.

### 2. Company drives between 15-Oct-2020 and 31-Oct-2020

Find company drives within given date range.

### 3. Company drives with students appeared

Using $lookup to join users collection.

### 4. Number of problems solved by a user

Aggregation query on Codekata.

### 5. Mentors with mentee count > 15

Using $size operator in aggregation.

### 6. Users absent and task not submitted between 15-Oct and 31-Oct

Combined attendance and task query using $lookup.

---

## 🚀 How to Run

1. Clone the repository
2. Install dependencies
3. Add MongoDB connection string in config/db.js
4. Run server

---

## 📌 Learning Outcome

- Understanding NoSQL schema design
- MongoDB relationships
- Aggregation pipelines
- Date filtering
- Real-world placement-style queries

---

