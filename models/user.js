// User collection
db.users.insertMany([
  {
    name: "Siva",
    email: "siva@gmail.com",
    batch: 34,
    mentorId: ObjectId("699dc27ed97f6ad3477c299d"),
    codekata_problem_solved: 150,
  },
  {
    name: "Ajay",
    email: "ajay@gmail.com",
    batch: 33,
    mentorId: ObjectId("699dc27ed97f6ad3477c299e"),
    codekata_problem_solved: 142,
  },
  {
    name: "Vicky",
    email: "vicky@gmail.com",
    batch: 34,
    mentorId: ObjectId("699dc27ed97f6ad3477c299f"),
    codekata_problem_solved: 128,
  },
  {
    name: "Naveen",
    email: "naveen@gmail.com",
    batch: 33,
    mentorId: ObjectId("699dc27ed97f6ad3477c29a0"),
    codekata_problem_solved: 120,
  },
  {
    name: "Raj",
    email: "raj@gmail.com",
    batch: 34,
    mentorId: ObjectId("699dc27ed97f6ad3477c29a1"),
    codekata_problem_solved: 110,
  },
  {
    name: "Ravi",
    email: "ravi@gmail.com",
    batch: 33,
    mentorId: ObjectId("699dc27ed97f6ad3477c29a2"),
    codekata_problem_solved: 100,
  },
  {
    name: "Pavan",
    email: "pavan@gmail.com",
    batch: 34,
    mentorId: ObjectId("699dc27ed97f6ad3477c29a3"),
    codekata_problem_solved: 90,
  },
  {
    name: "Rahul",
    email: "rahul@gmail.com",
    batch: 33,
    mentorId: ObjectId("699dc27ed97f6ad3477c29a4"),
    codekata_problem_solved: 80,
  },
  {
    name: "Ramesh",
    email: "ramesh@gmail.com",
    batch: 34,
    mentorId: ObjectId("699dc27ed97f6ad3477c29a5"),
    codekata_problem_solved: 70,
  },
  {
    name: "Rajesh",
    email: "rajesh@gmail.com",
    batch: 33,
    mentorId: ObjectId("699dc27ed97f6ad3477c29a6"),
    codekata_problem_solved: 60,
  },
]);

// Codekata collection
db.codekata.insertMany([
  { userId: ObjectId("699c74f5d97f6ad3477c29c5"), problem_solved: 10, total_problem: 50, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29c6"), problem_solved: 30, total_problem: 50, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29c7"), problem_solved: 40, total_problem: 50, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29c8"), problem_solved: 20, total_problem: 50, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29c9"), problem_solved: 50, total_problem: 50, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29ca"), problem_solved: 60, total_problem: 100, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29cb"), problem_solved: 70, total_problem: 100, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29cc"), problem_solved: 80, total_problem: 100, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29cd"), problem_solved: 90, total_problem: 100, date: ISODate("2026-01-01") },
  { userId: ObjectId("699c74f5d97f6ad3477c29ce"), problem_solved: 100, total_problem: 100, date:ISODate( "2026-01-01") }
]);

// Topics collection
db.topics.insertMany([
  { topic: "HTML", date: ISODate("2025-10-01") },
  { topic: "CSS", date: ISODate("2026-01-04") },
  { topic: "JAVASCRIPT", date: ISODate("2025-10-07") },
  { topic: "REACT", date: ISODate("2026-01-10") },
  { topic: "NODEJS", date: ISODate("2025-10-13") },
  { topic: "EXPRESS", date: ISODate("2025-10-16") },
  { topic: "MONGODB", date: ISODate("2026-01-19" )},
  { topic: "MERN", date: ISODate("2025-10-22") },
  { topic: "ANGULAR", date: ISODate("2026-01-25" )},
  { topic: "VUEJS", date: ISODate("2026-01-28" )}
]);

// Attendance collection
db.attendance.insertMany([
  { userId: ObjectId("699c74f5d97f6ad3477c29c5"), date: ISODate("2026-01-01"), status: "present" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c6"), date: ISODate("2020-10-17"), status: "absent" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c7"), date: ISODate("2026-01-11"), status: "present" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c8"), date: ISODate("2026-01-04"), status: "present" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c9"), date: ISODate("2020-10-18"), status: "absent" },
  { userId: ObjectId("699c74f5d97f6ad3477c29ca"), date: ISODate("2026-01-24"), status: "present" },
  { userId: ObjectId("699c74f5d97f6ad3477c29cb"), date: ISODate("2020-10-28"), status: "absent" },
  { userId: ObjectId("699c74f5d97f6ad3477c29cc"), date: ISODate("2026-01-30"), status: "present" },
  { userId: ObjectId("699c74f5d97f6ad3477c29cd"), date: ISODate("2020-10-30"), status: "absent" },
  { userId: ObjectId("699c74f5d97f6ad3477c29ce"), date: ISODate("2026-02-04"), status: "present" }
]);

// Tasks collection
db.tasks.insertMany([
  { userId: ObjectId("699c74f5d97f6ad3477c29c5"), task: "Task 1", assignedDate: ISODate("2026-01-01"), status: "pending" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c6"), task: "Task 2", assignedDate: ISODate("2025-10-01"), status: "completed" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c7"), task: "Task 3", assignedDate: ISODate("2025-10-05"), status: "pending" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c8"), task: "Task 4", assignedDate: ISODate("2026-01-05"), status: "completed" },
  { userId: ObjectId("699c74f5d97f6ad3477c29c9"), task: "Task 5", assignedDate: ISODate("2025-10-10"), status: "pending" },
  { userId: ObjectId("699c74f5d97f6ad3477c29ca"), task: "Task 6", assignedDate: ISODate("2026-01-10"), status: "completed" },
  { userId: ObjectId("699c74f5d97f6ad3477c29cb"), task: "Task 7", assignedDate: ISODate("2025-10-15"), status: "pending" },
  { userId: ObjectId("699c74f5d97f6ad3477c29cc"), task: "Task 8", assignedDate: ISODate("2026-01-15"), status: "completed" },    
  { userId: ObjectId("699c74f5d97f6ad3477c29cd"), task: "Task 9", assignedDate: ISODate("2026-01-20"), status: "pending"},
  { userId: ObjectId("699c74f5d97f6ad3477c29ce"), task: "Task 10", assignedDate:ISODate( "2026-01-20"), status: "completed" }
]);

//Company Drives Collection
db.company_drives.insertMany([
    {company: "Zoho", drive_date: ISODate("2026-01-04"), role:"Front End Developer", students_appeared: [ObjectId("699dd5efd97f6ad3477c29c5"),ObjectId("699dd5efd97f6ad3477c29ca")], status:"Selected"},
    {company: "HCL", drive_date: ISODate("2026-01-05"), role:"Back End Developer", students_appeared:[ObjectId("699dd5efd97f6ad3477c29c6"), ObjectId("699dd5efd97f6ad3477c29cb")], status: "Rejected"},
    {company: "TCS", drive_date: ISODate("2020-10-16"), role:"Full Stack Developer", students_appeared:[ObjectId("699dd5efd97f6ad3477c29c7"), ObjectId("699dd5efd97f6ad3477c29cc")], status: "Selected"},
    {company: "Capgemini", drive_date: ISODate("2026-01-07"), role:"Data Analyst", students_appeared:[ObjectId("699dd5efd97f6ad3477c29c8"), ObjectId("699dd5efd97f6ad3477c29cd")], status: "Rejected"},
    {company: "Infosys", drive_date: ISODate("2026-01-08"), role:"Machine Learning", students_appeared:[ObjectId("699dd5efd97f6ad3477c29c9"), ObjectId("699dd5efd97f6ad3477c29ce")], status: "Selected"},
    {company: "Google", drive_date: ISODate("2020-10-22"), role:"Cloud Computing", students_appeared:[ObjectId("699dd5efd97f6ad3477c29ca"), ObjectId("699dd5efd97f6ad3477c29c9")], status: "Selected"},
    {company: "Microsoft", drive_date: ISODate("2020-10-19"), role:"Artificial Intelligence", students_appeared:[ObjectId("699dd5efd97f6ad3477c29cb"), ObjectId("699dd5efd97f6ad3477c29c8")], status: "Rejected"},
    {company: "Amazon", drive_date: ISODate("2026-01-11"), role:"Cyber Security", students_appeared:[ObjectId("699dd5efd97f6ad3477c29cc"), ObjectId("699dd5efd97f6ad3477c29c7")], status: "Selected"},
    {company: "Oracle", drive_date:ISODate( "2020-10-24"), role:"Blockchain", students_appeared:[ObjectId("699dd5efd97f6ad3477c29cd"), ObjectId("699dd5efd97f6ad3477c29c6")], status: "Rejected"},
    {company: "IBM", drive_date: ISODate("2020-10-31"), role: "DevOps", students_appeared: [ObjectId("699dd5efd97f6ad3477c29ce"), ObjectId("699dd5efd97f6ad3477c29c5")], status: "Selected"}   
]);

// Mentor Collection
db.mentors.insertMany([
  {_id:101, name: "Venkat", email: "venkat@gmail.com", batch: 34 },
  {_id:102, name: "Ravi", email: "ravi@gmail.com", batch: 33 },
  {_id:103, name: "Raj", email: "raj@gmail.com", batch: 32 },
  {_id:104, name: "Rahul", email: "rahul@gmail.com", batch: 30 },
  {_id:105, name: "Rajesh", email: "rajesh@gmail.com", batch: 31 },
  {_id:106, name: "Ramesh", email: "ramesh@gmail.com", batch: 29 },
  {_id:107, name: "Gopi", email: "gopi@gmail.com", batch: 28 },
  {_id:108, name: "Ganesh", email: "ganesh@gmail.com", batch: 27 },
  {_id:109, name: "Girish", email: "girish@gmail.com", batch: 26 },
  {_id:110, name: "Gopal", email: "gopal@gmail.com", batch: 25 }
]);