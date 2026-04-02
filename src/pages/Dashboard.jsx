import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { removeEmployeeA } from "../features/employeeApiSlice";

function Home({dispatch, data}) {
    const navigate = useNavigate();

    const ids = data.data? Object.keys(data.data) : [];
    console.log(data)

    const ui = 
    (<div className="overflow-x-auto mt-5 px-5">
        <div className="dark:border-white border-black border rounded-2xl">
            <Table className="">
                <TableHead>
                    <TableRow>
                        <TableHeadCell className="dark:text-white text-black">Id</TableHeadCell>
                        <TableHeadCell className="dark:text-white text-black">Name</TableHeadCell>
                        <TableHeadCell className="dark:text-white text-black">Email</TableHeadCell>
                        <TableHeadCell className="dark:text-white text-black">Phone</TableHeadCell>
                        <TableHeadCell className="dark:text-white text-black">Department</TableHeadCell>
                        <TableHeadCell className="dark:text-white text-black">Actions</TableHeadCell>
                    </TableRow>
                </TableHead>
                <TableBody className="divide-y">
                    {ids.map((v, i) => 
                        <TableRow key={i} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white font-black">{v}</TableCell>
                            <TableCell className="dark:text-white text-black">{data.data[v]?.name}</TableCell>
                            <TableCell className="dark:text-white text-black">{data.data[v]?.email}</TableCell>
                            <TableCell className="dark:text-white text-black">{data.data[v]?.phone}</TableCell>
                            <TableCell className="dark:text-white text-black">{data.data[v]?.department}</TableCell>
                            <TableCell className="flex gap-3">
                                <button type="button" class="text-white bg-danger box-border border border-transparent hover:bg-danger-strong focus:ring-4 focus:ring-danger-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" onClick={() => dispatch(removeEmployeeA(v))}>Delete</button>
                                <button type="button" class="text-white bg-warning box-border border border-transparent hover:bg-warning-strong focus:ring-4 focus:ring-warning-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" onClick={() => {navigate("/editemployee/" + v)}}>Edit</button>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    </div>);

    return (
        <>
            <div className="mx-auto pt-5 text-center">
                <h1 className="dark:text-white text-black text-center font-black text-4xl pb-10">Employee Data Dashboard</h1>
                { data.isLoading ? <div className="dark:text-white text-black text-center font-black pt-5 text-4xl">Data is loading...</div>: data.isFailure? <div className="dark:text-red-400 text-red text-center font-black pt-5 text-4xl">Failed to load data!</div> : ids.length < 1? <div className="dark:text-white text-black text-center font-black pt-5 text-4xl">No data</div>: ui}
            </div>
        </>
    );
}

export default Home;