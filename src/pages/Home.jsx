import React, { useState } from 'react';
import Banner from '../components/Banner';
import FeaturedPosts from '../components/FeaturedPosts';
import { useLoaderData } from 'react-router';
import ExtraSec1 from '../components/ExtraSec1';
import ExtraSec2 from '../components/ExtraSec2';

const Home = () => {

    const initialPosts = useLoaderData();
    const [posts, setPosts] = useState(initialPosts);
    return (
        <div>
            <Banner></Banner>
            <FeaturedPosts posts={posts} setPosts={setPosts}></FeaturedPosts>
            <ExtraSec1></ExtraSec1>
            <ExtraSec2></ExtraSec2>
        </div>
    );
};

export default Home;