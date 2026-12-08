
import React, { useState } from 'react'
import z from 'zod'

function Contact() {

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
        } else {
            setErrors({})
            setUsers([...users, formData])

            setFormData({
                username: '',
                email: '',
                number: ''
            })
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">

            {/* Contact Form */}
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
                    Contact Us
                </h1>

                <p className="text-gray-500 text-center mb-6">
                    Please fill in your details
                </p>

                <form onSubmit={handleSubmit}>

                    <label className="block font-semibold text-gray-700 mb-2">
                        Username
                    </label>

                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Enter username"
                        className="w-full border border-gray-300 rounded-lg p-3 mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-4">
                        {errors.username}
                    </p>

                    <label className="block font-semibold text-gray-700 mb-2">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        className="w-full border border-gray-300 rounded-lg p-3 mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-4">
                        {errors.email}
                    </p>

                    <label className="block font-semibold text-gray-700 mb-2">
                        Phone Number
                    </label>

                    <input
                        type="text"
                        name="number"
                        value={formData.number}
                        onChange={handleChange}
                        placeholder="Enter 10 digit number"
                        className="w-full border border-gray-300 rounded-lg p-3 mb-1 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="text-red-500 text-sm mb-4">
                        {errors.number}
                    </p>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                        Submit
                    </button>

                </form>
            </div>

            {/* Contact Details Table */}
            <div className="w-full max-w-3xl mt-10">

                <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                    Contact Details
                </h2>

                <div className="overflow-x-auto bg-white rounded-xl shadow-lg">

                    <table className="w-full text-left">

                        <thead className="bg-blue-600 text-white">
                            <tr>
                                <th className="p-4">Username</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Number</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user, index) => (
                                <tr key={index} className="border-b hover:bg-blue-50">
                                    <td className="p-4">{user.username}</td>
                                    <td className="p-4">{user.email}</td>
                                    <td className="p-4">{user.number}</td>
                                </tr>
                            ))}

                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="3" className="text-center p-5 text-gray-500">
                                        No contact details yet
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    )
}

export default Contact
