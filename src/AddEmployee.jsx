import { useState, useEffect } from 'react'

export default function AddEmployee() {
    const [name, setName] = useState("");
    const [position, setPosition] = useState("");
    const [department, setDepartment] = useState("");
    const [yearsAtCompany, setYearsAtCompany] = useState(0);

    const [employees, setEmployees] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");


    const API_URL = 'https://employees-three.vercel.app/employees';

    const fetchEmployees = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setEmployees(data))
            .catch(err => console.log(err));
    }

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name !== '' || position !== '' || department !== '' || yearsAtCompany !== 0) {
            fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: Date.now(), name, position, department, yearsAtCompany })
            })
                .then(res => res.json())
                .then(fetchEmployees)
                .catch(err => console.log(err));
            setErrorMessage('');
        } else {
            setErrorMessage("All fields are required");
        }

        setName('');
        setPosition('');
        setDepartment('');
        setYearsAtCompany(0);
    }

    const handleChangeName = (e) => {
        setName(e.target.value)
    }

    const handleChangePosition = (e) => {
        setPosition(e.target.value)
    }

    const handleChangeDepartment = (e) => {
        setDepartment(e.target.value)
    }

    const handleChangeYears = (e) => {
        setYearsAtCompany(e.target.value)
    }

    return (
        <>
            <h1>Add Employee</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type='text'
                    placeholder="Name"
                    value={name}
                    onChange={handleChangeName}
                />

                <input
                    type='text'
                    placeholder="Position"
                    value={position}
                    onChange={handleChangePosition}
                />

                <input
                    type='text'
                    placeholder="Department"
                    value={department}
                    onChange={handleChangeDepartment}
                />

                <input
                    type='number'
                    placeholder="Years at Company"
                    value={yearsAtCompany}
                    onChange={handleChangeYears}
                />

                <button type="submit">Add Employee</button>
            </form>
            <p>{errorMessage}</p>

            <h3>Current Employees</h3>
            <ul>
                {employees.map((employee, index) => {
                    return <li key={index}>{employee.name} - {employee.position}({employee.department}) - {employee.yearsAtCompany} yrs</li>
                })}
            </ul>
        </>
    )
}