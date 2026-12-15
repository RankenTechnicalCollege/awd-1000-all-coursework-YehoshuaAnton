import { useState, useEffect } from "react";
import { faCheck, faEdit, faWarning } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Student = props => {
    const [editMode, setEditMode] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [gradYear, setGradYear] = useState("");

    useEffect(() => {
        setFirstName(props.student.firstName);
        setLastName(props.student.lastName);
        setEmail(props.student.email);
        setGradYear(props.student.gradYear);
    }, []);

    const saveStudent = () => {
        setEditMode(false);
        const updatedStudent = { firstName: firstName, lastName: lastName, email: email, gradYear: gradYear, id: props.student.id, image: props.student.image };
        props.updateStudent(updatedStudent);
    }

    return (
        <div className="card">
            <img src={props.student.image} alt="Student" className="card-image-top mx-auto" />
            {!editMode &&
                <ul className="list-group list-group-flush">
                    <li className="list-group-item text-center">{props.student.firstName}</li>
                    <li className="list-group-item text-center">{props.student.lastName}</li>
                    <li className="list-group-item text-center">{props.student.email}</li>
                    <li className="list-group-item text-center">{props.student.gradYear}</li>
                    <button type="button" className="btn btn-danger" onClick={() => props.removeStudent(props.student)}>Delete Student <FontAwesomeIcon icon={faWarning}></FontAwesomeIcon></button>
                    <button type="button" className="btn btn-warning" onClick={() => setEditMode(true)}>Edit Student <FontAwesomeIcon icon={faEdit}></FontAwesomeIcon></button>
                </ul>
            }
            {editMode &&
                <ul className="list-group list-group-flush">
                    <li className="list-group-item text-center">
                        <input type="text" className="form-control" value={firstName} onChange={e => setFirstName(e.currentTarget.value)} />
                    </li>
                    <li className="list-group-item text-center">
                        <input type="text" className="form-control" value={lastName} onChange={e => setLastName(e.currentTarget.value)} />
                    </li>
                    <li className="list-group-item text-center">
                        <input type="text" className="form-control" value={email} onChange={e => setEmail(e.currentTarget.value)} />
                    </li>
                    <li className="list-group-item text-center">
                        <input type="text" className="form-control" value={gradYear} onChange={e => setGradYear(e.currentTarget.value)} />
                    </li>
                    <li className="list-group item">
                        <button type="button" id="btnSave" className="btn btn-secondary" onClick={saveStudent}>Save Changes <FontAwesomeIcon icon={faCheck}></FontAwesomeIcon></button>
                    </li>
                </ul>
            }
        </div>
    )
}

export default Student
