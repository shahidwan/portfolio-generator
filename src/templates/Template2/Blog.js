import React from "react";
import "./Template2.css";

function Blog({ data }) {
  if (!data.blogTitle && !data.blogSummary) return null;

  return (
    <section className="t2-blog" id="blog">
      <div className="t2-container">
        <h2 className="t2-section-title">Blog</h2>
        <div className="t2-blog-content">
          <h3>{data.blogTitle}</h3>
          <p>{data.blogSummary}</p>
        </div>
      </div>
    </section>
  );
}

export default Blog;
