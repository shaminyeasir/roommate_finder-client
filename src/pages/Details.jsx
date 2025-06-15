import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { auth } from '../firebase.init';
import { onAuthStateChanged } from 'firebase/auth';

const Details = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [user, setUser] = useState(null);
    const [likeCount, setLikeCount] = useState(0);
    const [isOwner, setIsOwner] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });

        return () => unsubscribe();
    }, []);


    useEffect(() => {
        fetch(`http://localhost:3000/posts/${id}`)
            .then(res => res.json())
            .then(post => {
                setData(post);
                setLikeCount(post.likeCount || 0);
            })
            .catch(console.error);
    }, [id]);

    useEffect(() => {
        if (user && data) {
            setIsOwner(user.uid === data.uid);
        }
    }, [user, data]);

    const handleLike = () => {
        if (!user || isOwner) return;

        fetch(`http://localhost:3000/posts/${id}/like`, {
            method: "PATCH"
        })
            .then(res => res.json())
            .then(updated => {
                setLikeCount(updated.likeCount);
            })
            .catch(console.error);
    };

    if (!data) return <span className="loading loading-bars loading-xl"></span>;

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h2 className="text-xl font-bold mb-4">{likeCount} people interested in</h2>

            <div className="bg-white shadow-md rounded p-6 space-y-2">
                <h1 className="text-2xl font-bold">{data.title}</h1>
                <p><strong>Location:</strong> {data.location}</p>
                <p><strong>Room Type:</strong> {data.roomtype}</p>
                <p><strong>Availability:</strong> {data.availability}</p>
                <p><strong>Lifestyle:</strong> {data.lifestyle}</p>
                <p><strong>Description:</strong> {data.description}</p>
                <p><strong>Contact:</strong> {data.contact}</p>
                <p><strong>Email:</strong> {data.email}</p>
                <p><strong>Name:</strong> {data.name}</p>
                <p><strong>Rent:</strong> {data.rentamount}</p>
            </div>

            <button
                onClick={handleLike}
                disabled={!user || isOwner}
                className={`mt-4 px-4 py-2 cursor-pointer rounded font-semibold ${isOwner ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
            >
                Like
            </button>
        </div>
    );
};

export default Details;
