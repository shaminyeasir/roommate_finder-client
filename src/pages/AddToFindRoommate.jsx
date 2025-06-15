import React from 'react';
import Swal from 'sweetalert2';
import { auth } from '../firebase.init';

const AddToFindRoommate = () => {
    const uid = auth.currentUser.uid;
    const handleAddButton = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newPost = Object.fromEntries(formData.entries());
        const likeCount = 0;
        const newPostWithUid = { ...newPost, uid, likeCount }
        console.log(newPost);

        fetch('http://localhost:3000/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newPostWithUid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    console.log('Post added successfully.');

                    Swal.fire({
                        title: "Roommate post added successfully!",
                        icon: "success",
                        draggable: true
                    });

                    form.reset();
                }
            });
    };

    return (
        <div className="w-full my-[100px] mx-auto max-w-5xl p-4 rounded-md shadow sm:p-8 dark:bg-gray-50 dark:text-gray-800">
            <h2 className="mb-10 text-3xl font-semibold text-center">Add Your Roommate Post Here</h2>

            <form onSubmit={handleAddButton} noValidate className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm">Title</label>
                            <input type="text" name="title" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Location</label>
                            <input type="text" name="location" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Rent Amount</label>
                            <input type="number" name="rentamount" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Room Type</label>
                            <input type="text" name="roomtype" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Lifestyle Preferences</label>
                            <input type="text" name="lifestyle" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm">Description</label>
                            <input type="text" name="description" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Contact Info</label>
                            <input type="text" name="contact" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">Availability</label>
                            <input type="text" name="availability" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">User Email</label>
                            <input type="email" name="email" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm">User Name</label>
                            <input type="text" name="name" className="w-full px-3 py-2 border rounded-md" />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full hover:cursor-pointer px-8 py-3 font-semibold rounded-md bg-violet-600 text-white"
                >
                    Add Post
                </button>
            </form>
        </div>
    );
};

export default AddToFindRoommate;
