import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
function EditData() {
    const [id, setId] = useState(" ");
    const [rollno, setRollno] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [Class, setClass] = useState("");
    const [phone, setPhone] = useState();
    const params = useParams();
    const url = "http://localhost:3000/students/" + params.id;
    useEffect(() => { getDatabyIdinTextBox() }, []);
    const getDatabyIdinTextBox = async () => {
        let response = await fetch(url);
        response = await response.json();
        setId(response.id);
        setRollno(response.rollno);
        setName(response.name);
        setEmail(response.email);
        setClass(response.Class);
        setPhone(response.phone);
    };
    const navigate = useNavigate();
    const updateData = async (e) => {
        e.preventDefault();
        let response = await fetch(url, {
            "method": "PUT",
            body: JSON.stringify({ id, rollno, name, email, Class, phone })
        });
        response = await response.json();
        if (response) {
            alert("Data updated successfully..");
            navigate("/");
        };
    }
    return (
        <>
            <h1 className="text-center text-primary">Edit Data</h1>
            <div className="container">
                <form action="" className="mx-5">
                    <input type="number" value={id

                    } className="form-control" placeholder="Enter you ID" style={{ width: "700px" }} onChange={(e) => setId(e.target.value)} /> <br />
                    <input type="text" value={rollno} className="form-control" placeholder="Enter you RollNo." style={{ width: "700px" }} onChange={(e) => setRollno(e.target.value)} />  <br />
                    <input type="text" value={name} className="form-control" placeholder="Enter you Name" style={{ width: "700px" }} onChange={(e) => setName(e.target.value)} />  <br />
                    <input type="email" value={email} className="form-control" placeholder="Enter you Email" style={{ width: "700px" }} onChange={(e) => setEmail(e.target.value)} /> <br />
                    <input type="text" value={Class} className="form-control" placeholder="Enter you Class" style={{ width: "700px" }} onChange={(e) => setClass(e.target.value)} /> <br />
                    <input type="text" value={phone} className="form-control" placeholder="Enter you Phone" style={{ width: "700px" }} onChange={(e) => setPhone(e.target.value)} /> <br />
                    <button className="btn btn-secondary" onClick={updateData}>Update Data</button>
                </form>
            </div>
        </>)
}
export default EditData;