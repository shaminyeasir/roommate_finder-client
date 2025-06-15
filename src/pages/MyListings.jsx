import React, { useEffect, useState } from 'react';
import { auth } from '../firebase.init';
import { useNavigate } from 'react-router';
import { onAuthStateChanged } from 'firebase/auth';
import Swal from 'sweetalert2';

const MyListings = () => {
    const [user, setUser] = useState(null);
    const [myPosts, setMyPosts] = useState([]);
    const navigate = useNavigate();


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
            } else {
                setUser(null);
                navigate("/login");
            }
        });

        return () => unsubscribe();
    }, []);



    useEffect(() => {
        if (!user) return;

        fetch("http://localhost:3000/myposts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ uid: user.uid })
        })
            .then(res => res.json())
            .then(posts => {
                setMyPosts(posts);
                console.log("My Posts:", posts);
            })
            .catch(error => {
                console.error("Error fetching posts:", error);
            });
    }, [user]);


    const handleDelete = (id) => {
        console.log(id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed)
            if (result.isConfirmed) {


                fetch(`http://localhost:3000/posts/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Post has been deleted.",
                                icon: "success"
                            });

                            const remainingPosts = myPosts.filter(post => post._id !== id);
                            setMyPosts(remainingPosts);
                        }
                    })


            }
        });

    }

    const handleUpdate = (id) => {
        navigate(`/updatepost/${id}`);
    };

    return (
        <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
            <h2 className="my-10 text-2xl text-center font-semibold leading-tight">My Posts</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full text-xs">
                    <thead className="dark:bg-gray-300">
                        <tr className="text-left">
                            <th className="p-3">Serial No.</th>
                            <th className="p-3">Post ID</th>
                            <th className="p-3">Location</th>
                            <th className="p-3">Room Type</th>
                            <th className="p-3 text-right">Rent Amount</th>
                            <th className="p-3"></th>
                            <th className="p-3"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {myPosts.map((post, index) => (
                            <tr key={post._id} className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
                                <td className="p-3">{index + 1}</td>
                                <td className="p-3">{post._id}</td>
                                <td className="p-3">{post.location}</td>
                                <td className="p-3">{post.roomtype}</td>
                                <td className="p-3 text-right">{post.rentamount}</td>
                                <td className="p-3 text-right">
                                    <button onClick={() => handleUpdate(post._id)} className='cursor-pointer'>
                                        <span className="p-1 font-semibold dark:bg-violet-600 dark:text-gray-50">
                                            Update
                                        </span>
                                    </button>
                                </td>
                                <td className="p-3 text-right">
                                    <button onClick={() => handleDelete(post._id)} className='cursor-pointer'>
                                        <span className="p-1 font-semibold dark:bg-violet-600 dark:text-gray-50">
                                            Delete
                                        </span>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyListings;
