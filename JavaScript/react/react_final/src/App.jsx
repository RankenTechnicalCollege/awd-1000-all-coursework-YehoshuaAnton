import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import _ from "lodash";
import AddStudent from "./components/AddStudent";
import Student from "./components/Student";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [allStudents, setAllStudents] = useState(null);
  const [searchResults, setSearchResults] = useState(null);
  const [keywords, setKeywords] = useState("");
  const [gradYear, setGradYear] = useState("");

  useEffect(() => {
    const studentsLocalStorage = localStorage.getItem("students");
    if (studentsLocalStorage) {
      saveStudents(JSON.parse(studentsLocalStorage));
    } else {
      saveStudents(students);
    }
  }, []);

  const saveStudents = students => {
    setAllStudents(students);
    setSearchResults(students);
    if (localStorage) {
      localStorage.setItem("students", JSON.stringify(students))
    }
  }

  const addStudent = newStudent => {
    const updatedStudents = [...allStudents, newStudent];
    saveStudents(updatedStudents);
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

  const removeStudent = studentToDelete => {
    const updatedStudentArray = allStudents.filter(student => student.id !== studentToDelete.id);
    saveStudents(updatedStudentArray);
  }

  const updateStudent = updatedStudent => {
    const updatedStudentArray = allStudents.map(student => student.id === updatedStudent.id ? { ...student, ...updatedStudent } : student);
    saveStudents(updatedStudentArray);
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
      <div id="all-students" className="row">
        <h3>Students</h3>
        {searchResults && searchResults.map(student => (
          <div className="col-md-2" key={student.id}>
            <Student student={student} removeStudent={removeStudent} updateStudent={updateStudent} />
          </div>
        ))}
      </div>
      {<AddStudent addStudent={addStudent} />}
      <div id="search-students" className="row mt-4">
        <h3>Search</h3>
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
          <button type="button" className="btn btn-primary" onClick={searchStudents}>Search Students <FontAwesomeIcon icon={faSearch}></FontAwesomeIcon></button>
        </div>
      </div>
    </div>
  );
}

export default App;