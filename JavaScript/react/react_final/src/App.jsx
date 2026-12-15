import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import _ from "lodash";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import AddStudent from "./AddStudent";

function App() {
  const [allStudents, setAllStudents] = useState(null);
  const [searchResults, setSearchResults] = useState(null);
  const [keywords, setKeywords] = useState("");
  const [gradYear, setGradYear] = useState("");

  useEffect(() => {
    saveStudents(students);
  }, []);

  const saveStudents = students => {
    setAllStudents(students);
    setSearchResults(students)
  }

  const addStudent = newStudent => {
    const updatedStudents = [...allStudents, newStudent];
    setAllStudents(updatedStudents);
  }

  const searchStudents = () => {
    let keywordsArray = [];
    if (keywords) {
      keywordsArray = keywords.toLowerCase().split(" ");
    }
    if (gradYear) {
      keywordsArray.push(gradYear.toString());
    }
    if (keywordsArray.length < 0) {
      const searchResults = allStudents.filter(student => {
        for (const word of keywordsArray) {
          if (student.firstName.toLowerCase().includes(word) ||
            student.lastName.toLowerCase().includes(word) ||
            student.gradYear === parseInt(word)) {
            return true;
          }
        }
        return false;
      });
      setSearchResults(searchResults);
    } else {
      setSearchResults(allStudents);
    }
  }

  const students = [{
    id: nanoid(),
    firstName: "Boniface",
    lastName: "Ruppelin",
    email: "bruppelin0@goo.gl",
    image: "/images/",
    gradYear: 2026
  }, {
    id: nanoid(),
    firstName: "Benito",
    lastName: "Maccrea",
    email: "bmaccrea1@dailymail.co.uk",
    image: "/images/",
    gradYear: 2026
  }, {
    id: nanoid(),
    firstName: "Kelsi",
    lastName: "Millmore",
    email: "kmillmore2@desdev.cn",
    image: "/images/",
    gradYear: 2027
  }, {
    id: nanoid(),
    firstName: "Cherish",
    lastName: "Mertgen",
    email: "cmertgen3@skyrock.com",
    image: "/images/",
    gradYear: 2027
  }, {
    id: nanoid(),
    firstName: "Horten",
    lastName: "Railton",
    email: "hrailton4@nba.com",
    image: "/images/",
    gradYear: 2028
  }, {
    id: nanoid(),
    firstName: "Hynda",
    lastName: "Cornilleau",
    email: "hcornilleau5@alexa.com",
    image: "/images/",
    gradYear: 2028
  }, {
    id: nanoid(),
    firstName: "Isadore",
    lastName: "Ewell",
    email: "iewell6@buzzfeed.com",
    image: "/images/",
    gradYear: 2029
  }, {
    id: nanoid(),
    firstName: "Rosaline",
    lastName: "Cornwall",
    email: "rcornwall7@creativecommons.org",
    image: "/images/",
    gradYear: 2029
  }, {
    id: nanoid(),
    firstName: "Hewet",
    lastName: "Todman",
    email: "htodman8@phoca.cz",
    image: "/images/",
    gradYear: 2030
  }, {
    id: nanoid(),
    firstName: "Marlene",
    lastName: "Carus",
    email: "mcarus9@umn.edu",
    image: "/images/",
    gradYear: 2030
  }];

  return (
    <div className="container">
      <div className="row">
        {searchResults && searchResults.map(student => (
          <div className="col-md-2" key={student.id}>
            <div className="card">
              <img src={student.image} alt="Student" className="card-image-top mx-auto" />
              <ul className="list-group list-group-flush">
                <li className="list-group-item text-center">{student.firstName}</li>
                <li className="list-group-item text-center">{student.lastName}</li>
                <li className="list-group-item text-center">{student.email}</li>
                <li className="list-group-item text-center">{student.gradYear}</li>
              </ul>
            </div>
          </div>
        ))}
      </div>
      {/* {!allStudents && <button type="button" className="btn btn-lg btn-success" onClick={() => setAllStudents(students)}>Save Students</button>} */}
      {<AddStudent addStudent={addStudent} />}
      <div className="row mt-4">
        <div className="col mt-4">
          <label>Search by First or Last Name:
            <input type="text" name="" id="" className="form-control" placeholder="Search by First or Last Name" onChange={e => { setKeywords(e.currentTarget.value) }} value={keywords} />
          </label>
        </div>
        <div className="col-md-4">
          <select className="form-select" value={gradYear} onChange={e => setGradYear(e.currentTarget.value)}>
            <option value="">Select Year</option>
            {_.chain(allStudents)
              .map(student => { student.gradYear })
              .sort()
              .uniq()
              .map(year => (<option key={year} value={year}>{year}</option>))
              .value()}
          </select>
        </div>
        <div className="col-md-4">
          <button type="button" className="btn btn-primary" onClick={searchStudents}>Search Students</button>
        </div>
      </div>
    </div>
  );
}

export default App;