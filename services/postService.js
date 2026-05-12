const createPostModel = require('../models/post');


let posts = [];

function getAllPosts() {
    if (posts.length === 0) {
        return null;
    }
    return posts;
}

function getPostById(id) {
    const post = posts.find(p => p.id === id);
    if (!post) {
        return null;
    }
    return post;
}

function createPost(author,title,content) {
 const newPost = createPostModel(author, title, content);
    posts.push(newPost);
    return newPost;
}

function updatePost(id, author,title,content) {
    const post = getPostById(id);
    if (!post) {
        return null;
    }
    post.author = author || post.author;
    post.title = title;
    post.content = content;
    return post;
}


function deletePost(id) {
    const post = getPostById(id);
    if (!post) {
        return null;
    }
    posts = posts.filter(p => p.id !== id);
    return post;
}


module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};