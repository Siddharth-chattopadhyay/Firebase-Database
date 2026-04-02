import React from 'react';
import { Formik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { setEmployeeA } from '../features/employeeApiSlice';

function Addemployee ({dispatch, data}) {
    const { id } = useParams();

    const navigate = useNavigate();

    const eid = id || Date.now().toString();
    const name = data.data[eid]?.name ?? '';
    const email = data.data[eid]?.email ?? '';
    const phone = data.data[eid]?.phone ?? '';
    const department = data.data[eid]?.department ?? '';


    const globalClass = "mb-2 border text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-gray-400 dark:bg-cyan-950 bg-cyan-50 dark:text-white";

    return (
        <div className='flex justify-center'>
            <Formik
            initialValues={{ name, email, phone, department }}
            validate={values => {
                const errors = {};
                // Name
                if (!values.name) 
                    errors.name = "Please enter name";

                // Email
                if (!values.email)
                    errors.email = "Please enter @mail";
                else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email))
                    errors.email = "Invalid email";

                // Phone
                if (!values.phone)
                    errors.phone = "Please enter phone number";
                else if (!/^\d{10}$/.test(values.phone))
                    errors.phone = "Please enter a valid phone number";

                if (!values.department)
                    errors.department = "Please enter department";
                return errors;
            }}
            onSubmit={(values) => {
                alert(id ? "Updated!" : "Added!");
                dispatch(setEmployeeA(eid, values.name, values.email, values.phone, values.department));
                navigate("/");
            }}
            >
            {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
            
            }) => {
                const hasErrors = Object.keys(errors).length !== 0;
                const isTouched = Object.keys(touched).length !== 0;

                return (
                <form onSubmit={handleSubmit} className='text-center'>
                    <div className='py-5 flex'>
                        <div className='mx-5 w-50'>
                            <label htmlFor="name" className='dark:text-white text-black'>Name</label>
                            <input
                                className={globalClass + (errors.name && " border-danger outline-danger" || "")}
                                placeholder='Employee name'
                                type="text"
                                id="name"
                                name="name"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.name}
                            />
                            <br />
                            <span className="dark:text-red-500 text-wrap text-danger">{errors.name || ""}</span>
                        </div>
                        <div className='mx-5 w-50'>
                            <label htmlFor="email" className='dark:text-white text-black'>Email</label>
                            <input
                                className={globalClass + (errors.email && " border-danger outline-danger" || "")}
                                placeholder='Email'
                                type="email"
                                id="email"
                                name="email"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.email}
                            />
                            <br />
                            <span className="dark:text-red-500 text-wrap text-danger">{errors.email || ""}</span>
                        </div>
                    </div>
                    <div className='flex'>
                        <div className='mx-5 w-50'>
                            <label htmlFor="phone" className='dark:text-white text-black'>Phone</label>
                            <input
                                className={globalClass + (errors.phone && " border-danger outline-danger" || "")}
                                placeholder='Phone Number'
                                type="tel"
                                id="phone"
                                name="phone"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.phone}
                            />
                            <br />
                            <span className="dark:text-red-500 text-wrap text-danger">{errors.phone || ""}</span>
                        </div>
                        <div className='mx-5 w-50'>
                            <label htmlFor="department" className='dark:text-white text-black'>Department</label>
                            <input
                                className={globalClass + (errors.department && " border-danger outline-danger" || "")}
                                placeholder='Department'
                                type="text"
                                name="department"
                                id="department"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.department}
                            />
                            <br />
                            <span className="dark:text-red-500 text-wrap text-danger">{errors.department || ""}</span>

                        </div>
                    </div>
                    <div className='flex justify-center pt-5 '>
                        <button type="submit" className='text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 hover:cursor-pointer'>
                            {id ? "Edit" : "Add"} Employee
                        </button>
                    </div>
                </form>
            )}}
            </Formik>
        </div>
    );
}

export default Addemployee;