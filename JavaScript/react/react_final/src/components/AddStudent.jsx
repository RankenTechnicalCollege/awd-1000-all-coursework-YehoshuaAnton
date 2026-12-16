import { useState } from "react";
import { nanoid } from "nanoid";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlusCircle } from "@fortawesome/free-solid-svg-icons";
import "./AddStudent.css";

const AddStudent = (props) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [selectedFile, setSelectedFile] = useState();
    const [gradYear, setGradYear] = useState("");

    const imageUpdate = e => {
        setSelectedFile(e.target.files[0]);
    };

    const doStuff = () => {
        const newStudent = {
            id: nanoid(),
            firstName: firstName,
            lastName: lastName,
            email: email,
            image: URL.createObjectURL(selectedFile),
            gradYear: parseInt(gradYear)
        };
        props.addStudent(newStudent);
    };

    return (
        <div id="add-student" className="row mt-5">
            <h3>Add Student</h3>
            <div className="col-md-2">
                <label className="form-label">First Name:
                    <input type="text" className="form-control" id="firstName" name="firstName" placeholder="First Name" onChange={e => setFirstName(e.currentTarget.value)} value={firstName} required />
                </label>
            </div>
            <div className="col-md-2">
                <label className="form-label">Last Name:
                    <input type="text" className="form-control" id="lastName" name="lastName" placeholder="Last Name" onChange={e => setLastName(e.currentTarget.value)} value={lastName} required />
                </label>
            </div>
            <div className="col-md-2">
                <label className="form-label">Email:
                    <input type="email" className="form-control" id="email" name="email" placeholder="Email Address" onChange={e => setEmail(e.currentTarget.value)} value={email} required />
                </label>
            </div>
            <div className="col-md-2">
                <label className="form-label">Image:
                    <input type="file" className="form-control" id="file-upload" name="file-upload" onChange={imageUpdate} required />
                </label>
            </div>
            <div className="col-md-2">
                <label className="form-label">Graduation Year:
                    <input type="text" className="form-control" id="gradYear" name="gradYear" placeholder="Graduation Year" onChange={e => setGradYear(e.currentTarget.value)} value={gradYear} required />
                </label>
            </div>
            <div className="col-md-2">
                <button type="button" className="btn btn-success" id="buttonAdd" onClick={doStuff}>Add Student <FontAwesomeIcon icon={faPlusCircle}></FontAwesomeIcon></button>
            </div>
        </div>
    )
};

export default AddStudent;
