import React from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { auth } from '../firebase.init';
import Swal from 'sweetalert2';


const UpdatePost = () => {
    const uid = auth.currentUser.uid;
    const { id } = useParams();
    // const navigate = useNavigate();
    const [post, setPost] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3000/posts/${id}`)
            .then(res => res.json())
            .then(data => setPost(data));
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newPost = Object.fromEntries(formData.entries());
        const newPostWithUid = { ...newPost, uid }

        const res = await fetch(`http://localhost:3000/posts/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newPostWithUid)
        });
        const result = await res.json();

        if (result.modifiedCount > 0) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Post updated successfully.",
                showConfirmButton: false,
                timer: 1500
            });
        }


    }

    if (!post) return <p className="text-center mt-20">Loading...</p>;

    return (
        <div className="w-full my-[100px] mx-auto max-w-5xl p-4 rounded-md shadow sm:p-8 dark:bg-gray-50 dark:text-gray-800">
            <h2 className="mb-10 text-3xl font-semibold text-center">Update Your Roommate Post Here</h2>

            <form onSubmit={handleUpdate} noValidate className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm">Title</label>
                            <input type="text" name="title" defaultValue={post.title} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Location</label>
                            <input type="text" name="location" defaultValue={post.location} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Rent Amount</label>
                            <input type="number" name="rentamount" defaultValue={post.rentamount} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Room Type</label>
                            <input type="text" name="roomtype" defaultValue={post.roomtype} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Lifestyle Preferences</label>
                            <input type="text" name="lifestyle" defaultValue={post.lifestyle} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm">Description</label>
                            <input type="text" name="description" defaultValue={post.description} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Contact Info</label>
                            <input type="text" name="contact" defaultValue={post.contact} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Availability</label>
                            <input type="text" name="availability" defaultValue={post.availability} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">User Email</label>
                            <input type="email" name="email" value={post.email} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">User Name</label>
                            <input type="text" name="name" value={post.name} className="w-full px-3 py-2 border rounded-md" />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full hover:cursor-pointer px-8 py-3 font-semibold rounded-md bg-violet-600 text-white"
                >
                    Update Post
                </button>
            </form>
        </div>
    );
};

export default UpdatePost;