import React from "react";

interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
}

export default function DetailPost({ post }: { post: Post }) {
    return (
        <div style={{ marginBottom: "15px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <p><b>Id:</b> {post.id}</p>
        <p><b>Title:</b> {post.title}</p>
        <p><b>Content:</b> {post.content}</p>
        <p><b>Author:</b> {post.author}</p>
        </div>
    );
}