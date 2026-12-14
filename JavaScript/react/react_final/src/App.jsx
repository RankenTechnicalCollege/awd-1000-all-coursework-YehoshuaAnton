import { useState } from "react";
import { nanoid } from "nanoid";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AddStudent from "./AddStudent";

function App() {
  const [allStudents, setAllStudents] = useState(null);

  const students = [{
    id: nanoid(),
    firstName: "Boniface",
    lastName: "Ruppelin",
    email: "bruppelin0@goo.gl",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Benito",
    lastName: "Maccrea",
    email: "bmaccrea1@dailymail.co.uk",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Kelsi",
    lastName: "Millmore",
    email: "kmillmore2@desdev.cn",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Cherish",
    lastName: "Mertgen",
    email: "cmertgen3@skyrock.com",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Horten",
    lastName: "Railton",
    email: "hrailton4@nba.com",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Hynda",
    lastName: "Cornilleau",
    email: "hcornilleau5@alexa.com",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Isadore",
    lastName: "Ewell",
    email: "iewell6@buzzfeed.com",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Rosaline",
    lastName: "Cornwall",
    email: "rcornwall7@creativecommons.org",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Hewet",
    lastName: "Todman",
    email: "htodman8@phoca.cz",
    image: "/images/"
  }, {
    id: nanoid(),
    firstName: "Marlene",
    lastName: "Carus",
    email: "mcarus9@umn.edu",
    image: "/images/"
  }];

  const addStudent = (newStudent) => {
    const updatedStudents = [...allStudents, newStudent];
    setAllStudents(updatedStudents);
  }

  return (
    <div className="container">
      <div className="row">
        {allStudents && allStudents.map(student => (
          <div className="col-md-2" key={student.id}>
            <div className="card">
              <img src={student.image} alt="Student" />
              <ul className="list-group list-group-flush">
                <li className="list-group-item">{student.firstName}</li>
                <li className="list-group-item">{student.lastName}</li>
                <li className="list-group-item">{student.email}</li>
              </ul>
            </div>
          </div>
        ))}
      </div>
      {!allStudents && <button type="button" className="btn btn-lg btn-success" onClick={() => setAllStudents(students)}>Save Students</button>}
      {<AddStudent addStudent={addStudent} />}
    </div>
  );
}

export default App;