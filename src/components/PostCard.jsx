import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const PostCard = ({ post }) => {
    const { _id, availability, location, title, rentamount, roomtype } = post;

    return (
        <div className="card card-side bg-white shadow-md border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
            <div className="flex flex-col md:flex-row w-full justify-between items-start gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
                    <p className="text-gray-600"><span className="font-semibold">Location:</span> {location}</p>
                    <p className="text-gray-600"><span className="font-semibold">Room Type:</span> {roomtype}</p>
                    <p className="text-gray-600"><span className="font-semibold">Availability:</span> {availability}</p>
                    <p className="text-gray-600"><span className="font-semibold">Rent Amount:</span> {rentamount}</p>
                </div>

                <div className="mt-4 md:mt-0 self-end md:self-center">
                    <Link to={`/post/${_id}`}>
                        <button className="btn bg-orange-500 text-white hover:bg-orange-600 transition-colors duration-300">
                            See&nbsp;More
                        </button>
                    </Link>
                </div>
            </div>
        </div>

    );
};

export default PostCard;