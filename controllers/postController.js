const postService = require('../services/postService');

const getAllPosts = (req, res, next) => {
    const posts = postService.getAllPosts();
    if (!posts || posts.length === 0  ) {
        const error = new Error('No posts found');
        error.statusCode = 404;
        return next(error);
    }
    return res.json(posts);
};

const getPostById = (req,res,next) => {
    const postID = req.params.id;
    const post = postService.getPostById(postID);
    if(!post) {
        const error = new Error('Post not found');
        error.statusCode = 404;
        return next(error);
    }
    return res.json(post);
}

const createPost = (req,res,next) => {
    const {title, content, author} = req.body;
    if(!title || !content ) {
        const error = new Error('Title and content are required');
        error.statusCode = 400;
        return next(error);
    }
    const newPost = postService.createPost(author, title, content);
    return res.status(201).json(newPost);
}

const updatePost = (req,res,next) => {
    const postID = req.params.id;
    const {title, content, author} = req.body;
    if(!title || !content) {
        const error = new Error('Title and content are required');
        error.statusCode = 400;
        return next(error);
    }
    const updatedPost = postService.updatePost(postID, author, title, content);
    if(!updatedPost) {
        const error = new Error('Post not found');
        error.statusCode = 404;
        return next(error);
    }
    return res.json(updatedPost);
}

const deletePost = (req,res,next) => {
    const postID = req.params.id;
    const deletedPost = postService.deletePost(postID);
    if(!deletedPost) {
        const error = new Error('Post not found');
        error.statusCode = 404;
        return next(error);
    }
    return res.json({message: 'Post deleted successfully'});
}

module.exports = {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};