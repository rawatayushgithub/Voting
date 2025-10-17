var express = require("express");
var cors = require("cors");
var app = express();
const session = require("express-session");

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use(
  session({
    secret: "vote",
    saveUninitialized: false,
    resave: false,
    cookie: {
      secure: false, // must be false if not using HTTPS
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    },
  })
);

app.use(express.json());

// app.use(
//   session({
//     secret: "vote",
//     saveUninitialized: true,
//     resave: true,
//   })
// );

var mysql = require("mysql");
var connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "reactnode",
});

app.put("/addParty", function (req, res) {
  console.log(req.body);
  const party = req.body.party;

  connection.query(
    `Insert into party (partyName) values ('${party}')`,
    function (err, result) {
      if (err) {
        return res.send({ msg: "Party does not added " + err, st: false });
      }
      res.send({ msg: "Party added successful", st: true });
    }
  );
});

app.put("/removeParty", function (req, res) {
  console.log(req.body);
  const party = req.body.party;

  connection.query(
    `Select * from party where (partyName)=? `,
    [party],
    function (err, result) {
      if (err) {
        return res.send({
          msg: "Error occurred while finding party: " + err,
          st: false,
        });
      }
      if (result.length === 0) {
        // No such party
        return res.send({ msg: "❌ Party not found", st: false });
      }
      if (!err) {
        connection.query(
          "delete from party where (partyName) = ? ",
          [party],
          function (err, result) {
            if (err) {
              return res.send({ msg: "Party did not delete Successfully: " });
            }
            res.send({ msg: "Party deleted successful", st: true });
          }
        );
      }
    }
  );
});

app.put("/addVoter", function (req, res) {
  console.log(req.body);
  const name = req.body.voterName;
  const email = req.body.voterEmail;
  const password = Math.floor(1000 + Math.random() * 9000);

  connection.query(
    `Insert into voter (voterName, email, password) values ('${name}', '${email}', '${password}')`,
    function (err, result) {
      if (err) {
        return res.send({ msg: "Voter does not added " + err, st: false });
      }
      res.send({ msg: "Voter added successful", st: true, password: password });
    }
  );
});

app.put("/removeVoter", function (req, res) {
  console.log(req.body);
  const email = req.body.voterEmail;

  connection.query(
    `Select * from voter where (email)=? `,
    [email],
    function (err, result) {
      if (err) {
        return res.send({
          msg: "Error occurred while finding Voter: " + err,
          st: false,
        });
      }
      if (result.length === 0) {
        // No such party
        return res.send({ msg: "❌ Voter not found", st: false });
      }

      if (!err) {
        connection.query(
          "delete from Voter where (email) = ? ",
          [email],
          function (err, result) {
            if (err) {
              return res.send({
                msg: "Voter did not delete Successfully: ",
              });
            }
            res.send({ msg: "Voter deleted successful", st: true });
          }
        );
      }
    }
  );
});

// app.put("/vote", function (req, res) {
//   connection.query("Select * from party", function (req, result) {
//     if (err) {
//       return res.send({ msg: "Error in fetching the party", st: true });
//     }
//     if (err) {
//       return res.send({
//         msg: "Balance fetched successfully",
//         st: true,
//         party: result[0].partyName,
//       });
//     }
//   });
// });

app.get("/vote", function (req, res) {
  if (!req.session.loguser) {
    return res.send({ st: false, msg: "Unauthorized access" });
  }

  connection.query("SELECT * FROM party", function (err, result) {
    if (err) {
      return res.send({ msg: "Error in fetching parties", st: false });
    }

    res.send({
      msg: "Parties fetched successfully",
      st: true,
      parties: result,
      name: req.session.name, // send the user name
    });
  });
});

app.put("/login", function (req, res) {
  const email = req.body.email;
  const pin = req.body.pin;

  connection.query(
    `SELECT * FROM voter WHERE email='${email}' AND password='${pin}'`,
    function (err, result) {
      if (err) {
        return res.send({ st: false, msg: "SQL Error: " + err });
      }
      if (result.length > 0) {
        req.session.loguser = email;
        req.session.name = result[0].voterName;
        console.log(`Create Session ` + req.session.loguser);
        res.send({ st: true });
        // connection.query(`INSERT into uinfo (email) values('${email}')`);
      } else {
        res.send({ st: false });
      }
    }
  );
});

app.put("/logout", function (req, res) {
  req.session.destroy((err) => {
    if (err) {
      return res.send({ msg: "Logout not successful", st: false });
    }
    return res.send({ msg: "Logout successful", st: true });
  });
});

app.post("/castVote", (req, res) => {
  const selectedParty = req.body.party;

  // Check session first
  if (!req.session.loguser) {
    return res.send({ st: false, msg: "Unauthorized. Please login." });
  }

  const email = req.session.loguser;

  // Optional: check if user has already voted
  connection.query(
    "SELECT * FROM voting WHERE email = ?",
    [email],
    (err, result) => {
      if (err) return res.send({ st: false, msg: "Error checking vote." });

      if (result.length > 0) {
        return res.send({ st: false, msg: "You have already voted!" });
      }

      // Insert vote
      connection.query(
        "INSERT INTO voting (email, partyName) VALUES (?, ?)",
        [email, selectedParty],
        (err, result) => {
          if (err) {
            return res.send({ st: false, msg: "Error saving vote." });
          }
          res.send({ st: true, msg: "✅ Your vote has been recorded." });
        }
      );
    }
  );
});

app.get("/result", (req, res) => {
  const query = `
    SELECT partyName, COUNT(*) AS total_votes
    FROM voting
    GROUP BY partyName
    ORDER BY total_votes DESC
  `;

  connection.query(query, (err, results) => {
    if (err) {
      return res.send({ st: false, msg: "Error fetching results" });
    }

    if (results.length === 0) {
      return res.send({ st: false, msg: "No votes found" });
    }

    const topVotes = results[0].total_votes; //  find highest number of votes

    // Get all parties that have the topVotes count (handle tie)
    const winners = results.filter((r) => r.total_votes === topVotes);

    res.send({
      st: true,
      results,
      winners: winners.map((w) => w.partyName), // creating a new array that contains only the party names of the winning parties.
      votes: topVotes,
    });
  });
});

app.listen(5000, () => {
  console.log("Server started on http://localhost:5000");
});
