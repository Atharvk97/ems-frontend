import { useEffect, useState } from "react";
import api from "../services/api";
import { Table, Button } from "react-bootstrap";
import AddEmployeeModal from "./AddEmployeeModal";
import { ToastContainer, toast } from "react-toastify";

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);
  const [show, setShow] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await api.delete(`/employees/${id}`);
      toast.success("Employee deleted");
      fetchEmployees();
    } catch {
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Employees</h3>

      <Button className="mb-3" onClick={() => { setEditData(null); setShow(true); }}>
        Add Employee
      </Button>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Salary</th>
            <th>HRA</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(emp => (
            <tr key={emp.e_id}>
              <td>{emp.e_id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.salary}</td>
              <td>{emp.HRA}</td>
              <td>{emp.department}</td>
              <td>
                <Button size="sm" onClick={() => { setEditData(emp); setShow(true); }}>
                  Edit
                </Button>{" "}
                <Button size="sm" variant="danger" onClick={() => deleteEmployee(emp.e_id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <AddEmployeeModal
        show={show}
        handleClose={() => setShow(false)}
        refreshEmployees={fetchEmployees}
        editData={editData}
      />

      <ToastContainer />
    </div>
  );
}

export default EmployeeTable;
