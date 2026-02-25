// MongoDB  ->  Do comment in the CMD -> Control MongoDB Compass
// connect to the database with the following command
mongosh;

//create db with the following command
// use zen_class_mongodb

//Creating the collections (Tables)
db.createCollection("users");  //Done
db.createCollection("codekata");//Done
db.createCollection("attendance");//Done
db.createCollection("topics");//Done
db.createCollection("tasks");//Done
db.createCollection("company_drives");//Done
db.createCollection("mentors");

//To check the collections
// db.users.find();
// db.codekata.find();
// db.attendance.find();
// db.topics.find();
// db.tasks.find();
// db.company_drives.find();
// db.mentors.find();

// //To drop the collections
// db.users.drop();
// db.codekata.drop();
// db.attendance.drop();
// db.topics.drop();
// db.tasks.drop();
// db.company_drives.drop();
// db.mentors.drop();
