import { useState } from "react"

function AddNewData() {
    const [id, setId] = useState();
    const [rollno, setRollno] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [Class, setClass] = useState("");
    const [phone, setPhone] = useState();

    const AddStudent = async () => {
        const url = "http://localhost:3000/students";
        let response = await fetch(url, {
            method: "POST",
            body: JSON.stringify({ id: Number(id), rollno, name, email, Class, phone })
        });
        response = await response.json();
        if (response) {
            alert("New Student Added Successfully....");
        };
    }
    return (
        <>
            <h1 className="text-center text-primary">Add New Data</h1>

            <div className="container">
                <form action="" className="mx-5">
                    <input type="number" className="form-control" placeholder="Enter you ID" style={{ width: "700px" }} onChange={(e) => setId(parseInt(e.target.value))} /> <br />
                    <input type="text" className="form-control" placeholder="Enter you RollNo." style={{ width: "700px" }} onChange={(e) => setRollno(e.target.value)} />  <br />
                    <input type="text" className="form-control" placeholder="Enter you Name" style={{ width: "700px" }} onChange={(e) => setName(e.target.value)} />  <br />
                    <input type="email" className="form-control" placeholder="Enter you Email" style={{ width: "700px" }} onChange={(e) => setEmail(e.target.value)} /> <br />
                    <input type="text" className="form-control" placeholder="Enter you Class" style={{ width: "700px" }} onChange={(e) => setClass(e.target.value)} /> <br />
                    <input type="text" className="form-control" placeholder="Enter you Phone" style={{ width: "700px" }} onChange={(e) => setPhone(e.target.value)} /> <br />
                    <button className="btn btn-secondary" onClick={AddStudent}>Enter Data</button>
                </form>
            </div>
        </>
    )
}
export default AddNewData;