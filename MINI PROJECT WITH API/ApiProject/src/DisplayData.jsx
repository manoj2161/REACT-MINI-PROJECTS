import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function DisplayData() {
    const [studentData, setstudentData] = useState([]);

    async function renderData() {
        const url = "http://localhost:3000/students";
        let response = await fetch(url);
        response = await response.json()
        setstudentData(response);

    }
    const navigation = useNavigate();
    const editStudentData = (id) => {
        navigation("edit/" + id);
    }
    const deleteData = async (id) => {
        const url = "http://localhost:3000/students";
        let response = await fetch(url + "/" + id, {
            method: "DELETE"
        });
        response = await response.json();
        if (response) {
            confirm("Do you want to delete the record ?");
            renderData();
        };
    };
    useEffect(() => {
        renderData();
    }, [])
    return (
        <>
            <h1 className="text-center text-primary">Display Data</h1>

            <table className="table table-hover container">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>ROLL NO.</th>
                        <th>NAME</th>
                        <th>EMAIL</th>
                        <th>CLASS</th>
                        <th>PHONE</th>
                        <th>ACTION</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        studentData.map((student, index) => (
                            <tr key={student.id}>
                                <td>{index + 1}</td>
                                <td>{student.rollno}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.Class}</td>
                                <td>{student.phone}</td>
                                <td><button className="btn btn-danger" onClick={() => deleteData(student.id)}>DELETE</button></td>
                                <td>
                                    <button className="btn btn-warning" onClick={() => editStudentData(student.id)}>EDIT</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </>
    )
}
export default DisplayData;
