import React from "react";
import "./Template1.css";

function Blog({ data }) {
  if (!data.blogTitle && !data.blogSummary) return null;

  return (
    <section className="t1-blog" id="blog">
      <div className="t1-container">
        <h2 className="t1-section-title">Blog</h2>
        <div className="t1-blog-content">
          <h3>{data.blogTitle}</h3>
          <p>{data.blogSummary}</p>
        </div>
      </div>
    </section>
  );
}

export default Blog;
