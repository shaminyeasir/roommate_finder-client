import React from 'react';
import { Link, useLoaderData } from 'react-router';

const BrowseListing = () => {
    const posts = useLoaderData();
    console.log(posts)
    return (
        <div>
            <div className="container p-2 mx-auto sm:p-4 dark:text-gray-800">
                <h2 className="my-10 text-2xl text-center font-semibold leading-tight">All Roommate Find Posts</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-xs">
                        <colgroup>
                            <col />
                            <col />
                            <col />
                            <col />
                            <col />
                            <col className="w-24" />
                        </colgroup>
                        <thead className="dark:bg-gray-300">
                            <tr className="text-left">
                                <th className="p-3">Serial No.</th>
                                <th className="p-3">Post ID</th>
                                <th className="p-3">Location</th>
                                <th className="p-3">Room Type</th>
                                <th className="p-3 text-right">Rent Amount</th>
                                <th className="p-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                posts.map((post, index) => (
                                    <tr key={post._id} className="border-b border-opacity-20 dark:border-gray-300 dark:bg-gray-50">
                                        <td className="p-3">
                                            <p>{index + 1}</p>
                                        </td>
                                        <td className="p-3">
                                            <p>{post._id}</p>
                                        </td>
                                        <td className="p-3">
                                            <p>{post.location}</p>
                                        </td>
                                        <td className="p-3">
                                            <p>{post.roomtype}</p>
                                        </td>
                                        <td className="p-3 text-right">
                                            <p>{post.rentamount}</p>
                                        </td>
                                        <td className="p-3 text-right pl-20">


                                            <button className="btn join-item cursor-pointer">
                                                <Link to={`/post/${post._id}`}> See{" "}More</Link>
                                            </button>


                                        </td>
                                    </tr>
                                ))

                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BrowseListing;