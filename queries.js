//1. Find all the topics and tasks which are thought in the month of October

db.topics.find({
  date: { $gte: new Date("2025-10-01"), $lte: new Date("2025-10-31") },
});

db.tasks.find({
  assignedDate: { $gte: new Date("2025-10-01"), $lte: new Date("2025-10-31") },
});

//2. Find all the company drives which appeared between 15 oct-2020 and 31-oct-2020

db.company_drives.find({
  drive_date: { $gte: new Date("2020-10-15"), $lte: new Date("2020-10-31") },
});

//3. Find all the company drives and students who are appeared for the placement.
db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "students_appeared",
      foreignField: "_id",
      as: "Student_details",
    },
  },
]);

//4. Find the number of problems solved by the user in codekata

db.codekata.aggregate([
  {
    $group: {
      _id: "$userId",
      total_problems_solved: { $sum: "$problem_solved" },
    },
  },
]);

//5. Find all the mentors with who has the mentee's count more than 15

db.users.aggregate([
  {
    $group: {
      _id: "$mentorId",
      count_mentees: { $sum: 1 },
    },
  },

  {
    $match: {
      count_mentees: { $gte: 15 },
    },
  },
]);

//6. Find the number of users who are absent and task is not submitted  between 15 oct-2020 and 31-oct-2020
db.attendance.aggregate([
  {
    $match: {
      status: "absent",
      date: { $gte: new Date("2020-10-15"), $lte: new Date("2020-10-31") },
    },
  },
  {
    $lookup: {
      from: "tasks",
      localField: "userId",
      foreignField: "userId",
      as: "task_details",
    },
  },
  {
    $unwind: "$task_details",
  },
  {
    $match: {
      "task_details.status": "pending",
    },
  },
  {
    $count: "total_absent_and_task_not_submitted",
  },
]);
