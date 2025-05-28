const express = require("express"); //importation de express
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/education");

//*** start import models

const User = require("./models/users");
const Course = require("./models/cours");
const Classe = require("./models/classe");
const Note = require("./models/note");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const session = require("express-session");
const multer = require("multer");
const path = require("path");
const nodemailer = require("nodemailer");

//*** end import models
const secretKey = "secretHouda";
const app = express(); //creation d'une application
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));
//session
app.use(
  session({
    secret: secretKey,
    resave: false,
    saveUninitialized: true,
    cookie: {},
  })
);
// parse application/json
app.use(bodyParser.json());
// Security configuration
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, Accept, Content-Type, X-Requested-with, Authorization"
  );
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, DELETE, OPTIONS, PATCH, PUT"
  );

  next();
});

app.use("/images", express.static(path.join("bakend/images")));
app.use("/cvs", express.static(path.join("bakend/cvs")));
// unplod photos
// unplod photos
const MIME_TYPE = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
};

const MIME_TYPE_CV = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
};

const storage = multer.diskStorage({
  // destination
  destination: (req, file, cb) => {
    const isValid = MIME_TYPE[file.mimetype];
    let error = new Error("Mime type is invalid");
    if (isValid) {
      error = null;
    }
    cb(null, "bakend/images");
  },
  filename: (req, file, cb) => {
    const name = file.originalname.toLowerCase().split(" ").join("-");
    const extension = MIME_TYPE[file.mimetype];
    const imgName = name + "-" + Date.now() + "-houda-" + "." + extension;
    cb(null, imgName);
  },
});

const storageCV = multer.diskStorage({
  // destination
  destination: (req, file, cb) => {
    const isValid = MIME_TYPE_CV[file.mimetype];
    let error = new Error("Mime type is invalid");
    if (isValid) {
      error = null;
    }
    cb(null, "bakend/cvs");
  },
  filename: (req, file, cb) => {
    const name = file.originalname.toLowerCase().split(" ").join("-");
    const extension = MIME_TYPE_CV[file.mimetype];
    const cvname = name + "-" + Date.now() + "-houda-" + "." + extension;
    cb(null, cvname);
  },
});

// Now, this can be safely used in the signup route
app.post(
  "/user/signup",
  multer({ storage: storage }).fields([{ name: "image" }, { name: "cv" }]),
  (req, res) => {
    console.log(req.body);
    console.log("Files", req.files);
    let url = req.protocol + "://" + req.get("host");

    // Profile Image
    let image = req.files["image"]
      ? url + "/images/" + req.files["image"][0].filename
      : null;
    console.log("CV File Data:", req.files["cv"]);

    // CV File
    let cv = req.files["cv"]
      ? url + "/cvs/" + req.files["cv"][0].filename
      : null;

    bcrypt.hash(req.body.password, 10, function (err, hash) {
      if (err) {
        console.log("bcrypt error");
      } else {
        const data = new User({
          firstName: req.body.firstName,
          lastName: req.body.lastName,
          email: req.body.email,
          adresse: req.body.adresse,
          tel: req.body.tel,
          sepecialite: req.body.sepecialite,
          role: req.body.role,
          password: hash,
          image: image,
          cv: cv,
        });

        data.save((error, docs) => {
          if (error) {
            console.log("Database error", error);
            res.status(200).json({ message: "1" });
          } else {
            res.status(200).json({ message: "0" });
          }
        });
      }
    });
  }
);
app.post("/user/login", (req, res) => {
  console.log("Received request body:", req.body);
  console.log("Checking for user with tel:", `"${req.body.tel}"`);

  User.findOne({ tel: req.body.tel.trim() }).then(async (findUser) => {
    console.log("here req.body", req.body);

    if (!findUser) {
      console.log("User not found in database!");
      return res.status(200).json({ message: "0" });
    }

    console.log("Database Password Hash:", findUser.password);
    console.log("Entered Password:", req.body.password);

    const trustedPwd = await bcrypt.compare(
      req.body.password,
      findUser.password
    );

    if (!trustedPwd) {
      return res.status(200).json({ message: "1" });
    }

    console.log("here findUser", findUser);

    req.session.regenerate(function (err) {
      if (err) {
        console.log("erro1", err);
      }

      req.session.user = { id: findUser._id, firstName: findUser.firstName };

      req.session.save(function (err) {
        if (err) {
          console.log("erro2", err);
        } else {
          console.log("session saved");
        }
      });
    });

    const token = jwt.sign({ user: findUser }, secretKey, { expiresIn: "1h" });

    return res.status(200).json({ message: "2", user: token });
  });
});
//cours
app.post("/cours", (req, res) => {
  console.log("here into Add cour", req.session.user);
  console.log("here req body", req.body);

  const data = new Course({
    title: req.body.title,
    description: req.body.description,
    price: req.body.price,
    duration: req.body.duration,
    teacherId: req.body.teacherId,
  });

  data
    .save()
    .then(() => res.status(200).json({ message: "cours added successfully" }));
});
app.get("/cours", (req, res) => {
  Course.find()
    .populate("teacherId", "firstName lastName")
    .then((Coursefound) => {
      res.status(200).json({ cours: Coursefound });
    });
});
app.put("/cours", (req, res) => {
  const data = new Course({
    _id: req.body._id,
    title: req.body.title,
    description: req.body.description,
    price: req.body.price,
    duration: req.body.duration,
  });
  Course.updateOne({ _id: req.body._id }, data).then(() => {
    res.status(200).json({ message: "Course update" });
  });
});

// Make sure the route is defined correctly
app.get("/cours/:id", (req, res) => {
  const id = req.params.id;
  Course.findOne({ _id: id }).then((findCours) => {
    res.status(200).json({ cour: findCours });
  });
});
app.delete("/cours/:id", (req, res) => {
  const id = req.params.id;
  Course.deleteOne({ _id: id }).then(() =>
    res.status(200).json({ message: "Course deleted" })
  );
});

app.post("/user/signup-admin", (req, res) => {
  console.log("Here into signup");
  console.log("Request body:", req.body);

  bcrypt.hash(req.body.password, 10, function (err, hash) {
    if (err) {
      console.error("Bcrypt error:", err);
      return res.status(500).json({ message: "Error hashing password" });
    }

    const data = new User({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      tel: req.body.tel,
      adresse: req.body.adresse,
      role: req.body.role,
      password: hash,
    });

    data.save((error, docs) => {
      if (error) {
        console.error("Database save error:", error);
        return res.status(500).json({ message: "Signup failed", error });
      } else {
        console.log("Signup successful:", docs);
        return res.status(201).json({ message: "success", user: docs }); // Make sure the message is "success"
      }
    });
  });
});

// Get teachers
app.get("/user/teachers", (req, res) => {
  User.find({ role: "Teacher" }).then((userfound) => {
    res.status(200).json({ allteachers: userfound });
  });
});

// Get students
app.get("/user/students", (req, res) => {
  User.find({ role: "Student" }).then((userfound) => {
    res.status(200).json({ allstudents: userfound });
  });
});

// Get all users
app.get("/user/all", (req, res) => {
  User.find().then((Userfound) => {
    res.status(200).json({ users: Userfound });
  });
});

// delete user
app.delete("/user/:id", (req, res) => {
  const id = req.params.id;
  User.deleteOne({ _id: id }).then(() =>
    res.status(200).json({ message: "user deleted" })
  );
});
app.get("/user/:id", (req, res) => {
  const id = req.params.id;
  User.findOne({ _id: id }).then((finduser) => {
    res.status(200).json({ user: finduser });
  });
});

app.put("/user", (req, res) => {
  const data = new User({
    _id: req.body._id,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    adresse: req.body.adresse,
    tel: req.body.tel,
  });
  User.updateOne({ _id: req.body._id }, data).then(() => {
    res.status(200).json({ message: "user update" });
  });
});

app.put("/user/status/:id", (req, res) => {
  const userId = req.params.id;
  const newStatus = req.body.status;

  User.findByIdAndUpdate(userId, { status: newStatus }, { new: true })
    .then((updatedUser) => {
      res.json(updatedUser);
    })
    .catch((error) => {
      res.status(400).send(error);
    });
});
// User route

// Assign course to teacher
app.post("/assign-course", async (req, res) => {
  const { courseId, teacherId } = req.body;

  if (!courseId || !teacherId) {
    return res.status(400).json({ message: "Missing courseId or teacherId" });
  }

  // Update the course with the teacher ID
  await Course.findByIdAndUpdate(courseId, { teacherId: teacherId });

  // Add the course to the teacher's courses array
  await User.findByIdAndUpdate(
    teacherId,
    { $addToSet: { cours: courseId } } // $addToSet prevents duplicates
  );

  res.status(200).json({ message: "Course assigned successfully" });
});

// Remove course assignment
app.post("/remove-course-assignment", async (req, res) => {
  const { courseId } = req.body;

  if (!courseId) {
    return res.status(400).json({ message: "Missing courseId" });
  }

  // Find the course to get the teacher ID
  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  const teacherId = course.teacherId;

  // Remove the teacher from the course
  await Course.findByIdAndUpdate(courseId, { $unset: { teacherId: "" } });

  // If there was a teacher assigned, remove the course from their list
  if (teacherId) {
    await User.findByIdAndUpdate(teacherId, { $pull: { cours: courseId } });
  }

  res.status(200).json({ message: "Course assignment removed successfully" });
});

// Fetch courses with teachers

app.get("/user/teachers/:id", (req, res) => {
  const id = req.params.id;
  User.findOne({ _id: id }).then((findTeacher) => {
    res.status(200).json({ teacher: findTeacher });
  });
});
app.get("/cours/teacher/:teacherId", (req, res) => {
  const teacherId = req.params.teacherId;

  console.log("teacherId ------", teacherId);

  if (!teacherId) {
    return res.status(400).json({ message: "Teacher ID is required" });
  }
  Course.find({ teacherId: teacherId })
    .populate("teacherId")
    .then((courses) => {
      console.log("here found courses ----- ", courses);

      if (courses.length === 0) {
        return res
          .status(404)
          .json({ message: "No courses found for this teacher" });
      }
      res.status(200).json({ cours: courses });
    });
});

app.get("/classe_with_populate", (req, res) => {
  Classe.find()
    .populate("teacherId")
    .populate("studentIds")
    .populate("courIds")
    .then((docs) => {
      res.status(200).json({ classes: docs });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ message: "An error occurred", error: err });
    });
});

//
//   Classe.find()
//     .populate("teacherId")
//     .populate("studentIds")
//     .populate("courIds")
//     .then((docs) => {
//       res.status(200).json({ classes: docs });
//     })
//     .catch((err) => {
//       console.error(err);
//       res.status(500).json({ message: "An error occurred", error: err });
//     });
// });

app.post("/classe", (req, res) => {
  console.log("here into Add classe", req.session.user);
  console.log("here req body", req.body);

  const data = new Classe({
    name: req.body.name,
    subject: req.body.subject,
    teacherId: req.body.teacherId,
    studentIds: req.body.studentIds,
    courIds: req.body.courIds,
  });

  data
    .save()
    .then(() => res.status(200).json({ message: "classe added successfully" }));
});

app.get("/classe", (req, res) => {
  Classe.find().then((classeefound) => {
    res.status(200).json({ classe: classeefound });
  });
});
app.delete("/classe/:id", (req, res) => {
  const id = req.params.id;
  Classe.deleteOne({ _id: id }).then(() =>
    res.status(200).json({ message: "Classe deleted" })
  );
});
app.put("/classe", (req, res) => {
  const data = new Classe({
    _id: req.body._id,
    name: req.body.name,
    subject: req.body.subject,
    teacherId: req.body.teacherId,
    studentIds: req.body.studentIds,
    courIds: req.body.courIds,
  });
  Classe.updateOne({ _id: req.body._id }, data).then(() => {
    res.status(200).json({ message: "Classe update" });
  });
});
app.get("/classe/:id", (req, res) => {
  const id = req.params.id;
  Classe.findOne({ _id: id }).then((findClasse) => {
    res.status(200).json({ classe: findClasse });
  });
});

//notes
app.post("/Note", (req, res) => {
  console.log("here into Add notes", req.session.user);
  console.log("here into adding note :", req.body);

  const data = new Note({
    _id: req.body._id,
    note: req.body.note,
    Commentaires: req.body.Commentaires,
    mention: req.body.mention,
    teacherId: req.body.teacherId,
    studentIds: req.body.studentIds,
    courseIds: req.body.courseIds,
  });

  data
    .save()
    .then(() => res.status(200).json({ message: "cours added successfully" }));
});
// Get single class with populated fields
app.get("/Note/:input", async (req, res) => {
  const input = req.params.input;
  const isPhoneNumber = /^\d+$/.test(input);

  const student = isPhoneNumber
    ? await User.findOne({ tel: input })
    : await User.findOne({ firstName: input });

  if (!student) {
    return res.status(404).json({ notes: [] });
  }

  Note.find({ studentIds: student._id })
    .populate("teacherId")
    .populate("courseIds")
    .then((foundNote) => {
      console.log("here found note, ", foundNote);
      res.json({ notes: foundNote });
    });

  // const notes = await Note.find({ studentIds: student._id });

  // const formattedNotes = notes.map((n) => ({
  //   note: n.note,
  //   commentaires: n.commentaires || "",
  //   mention: n.mention || "",
  //   teacherId: n.teacherId || "",
  //   studentId: n.studentIds || "",
  //   courseIds: n.courseIds || "",
  // }));
});

module.exports = app;
