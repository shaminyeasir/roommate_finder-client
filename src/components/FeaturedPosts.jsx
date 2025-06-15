import React from 'react';

import PostCard from './PostCard';

const FeaturedPosts = ({ posts, setPosts }) => {


    return (
        <div>
            <h1 className='text-[28px] font-[800] text-center mt-[50px] py-[50px] bg-gray-100'>Featured Roommates Post Section</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 px-4 sm:px-8 md:px-16 lg:px-[160px] bg-gray-100 py-6'>
                {
                    posts.map(post => <PostCard
                        key={post._id}
                        posts={posts}
                        setPosts={setPosts}
                        post={post}></PostCard>)
                }
            </div>
        </div>
    );
};

export default FeaturedPosts;