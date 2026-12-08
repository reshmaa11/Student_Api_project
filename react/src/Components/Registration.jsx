
import React, { useState } from 'react'
import z from 'zod'

function Registration() {

    const schema = z.object({
        username: z.string()
    .min(3, {
        message: "Username must be at least 3 characters"
    })
    .regex(/^[A-Za-z ]+$/, {
        message: "Username should contain only letters"
    }),
        email: z.string().email({
            message: "Invalid email address"
        }),
        number: z.string().regex(/^\d{10}$/, {
            message: "Phone number must be 10 digits"
        })
    })

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        number: ''
    })

    const [users, setUsers] = useState([])
    const [editIndex, setEditIndex] = useState(null)
    const [errors, setErrors] = useState({})

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()

        const result = schema.safeParse(formData)

        if (!result.success) {
            const newErrors = {}

            result.error.issues.forEach((error) => {
                newErrors[error.path[0]] = error.message
            })

            setErrors(newErrors)
            return
        }

        setErrors({})

        if (editIndex === null) {
            setUsers([...users, formData])
        } else {
            const updatedUsers = [...users]
            updatedUsers[editIndex] = formData
            setUsers(updatedUsers)
            setEditIndex(null)
        }

        setFormData({
            username: '',
            email: '',
            number: ''
        })
    }

    function handleEdit(index) {
        setFormData(users[index])
        setEditIndex(index)
        setErrors({})
    }

    function handleDelete(index) {
        setUsers(users.filter((user, i) => i !== index))

        if (editIndex === index) {
            setEditIndex(null)
            setFormData({
                username: '',
                email: '',
                number: ''
            })
        } else if (editIndex !== null && editIndex > index) {
            setEditIndex(editIndex - 1)
        }
    }

    return (
        <>
            <h2>Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter username"
                />
                <p>{errors.username}</p>
                <br />

                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email"
                />
                <p>{errors.email}</p>
                <br />

                <input
                    type="text"
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                />
                <p>{errors.number}</p>
                <br />

                <button type="submit">
                    {editIndex === null ? 'Submit' : 'Update'}
                </button>

            </form>

            <h2>Registered Users</h2>

            <table border="1">
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Number</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user, index) => (
                        <tr key={index}>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>{user.number}</td>
                            <td>
                                <button
                                    type="button"
                                    onClick={() => handleEdit(index)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDelete(index)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default Registration
