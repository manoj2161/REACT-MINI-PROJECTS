import { useState } from "react"

function AddNewData() {
    const [id, setId] = useState("");
    const [rollno, setRollno] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [Class, setClass] = useState("");
    const [phone, setPhone] = useState("");

    const AddStudent = async () => {
        if (!id.trim()) {
            alert("Please enter ID");
            return;
        }
        const url = "http://localhost:3000/students";
        let response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: id.trim(), rollno, name, email, Class, phone: parseInt(phone) })
        });
        response = await response.json();
        if (response) {
            alert("New Student Added Successfully....");
            console.log(response);

        };
    }
    return (
        <>
            <h1 className="text-center text-primary">Add New Data</h1>

            <div className="container">
                <form onSubmit={AddStudent} className="mx-5">
                    <input type="text" placeholder="Enter your ID" value={id} onChange={(e) => { setId(e.target.value) }} className="form-control" style={{ width: "700px" }} /> <br />
                    <input type="text" className="form-control" placeholder="Enter you RollNo." style={{ width: "700px" }} onChange={(e) => setRollno(e.target.value)} />  <br />
                    <input type="text" className="form-control" placeholder="Enter you Name" style={{ width: "700px" }} onChange={(e) => setName(e.target.value)} />  <br />
                    <input type="email" className="form-control" placeholder="Enter you Email" style={{ width: "700px" }} onChange={(e) => setEmail(e.target.value)} /> <br />
                    <input type="text" className="form-control" placeholder="Enter you Class" style={{ width: "700px" }} onChange={(e) => setClass(e.target.value)} /> <br />
                    <input type="text" className="form-control" placeholder="Enter you Phone" style={{ width: "700px" }} onChange={(e) => setPhone(e.target.value)} /> <br />
                    <button type="submit" className="btn btn-secondary">Enter Data</button>
                </form>
            </div>
        </>
    )
}
export default AddNewData;