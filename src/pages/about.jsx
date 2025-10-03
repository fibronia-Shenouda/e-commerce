import React from "react";

export default function About() {
  return (
    <div className="container mt-3 mb-3">
      <div className="card shadow-sm p-4">
        <h2 className="text-center fw-bold">About Us</h2>
        <hr />

        {/* Introduction */}
        <p className="lead text-center">
          Welcome to our platform! We are dedicated to providing high-quality services and enhancing user experience through innovation and technology.
        </p>

        {/* Mission Section */}
        <div className="mt-4">
          <h4 className="fw-bold">🎯 Our Mission</h4>
          <p>
            Our mission is to create exceptional digital experiences that make life easier and businesses more efficient.
            We strive to provide user-friendly solutions that cater to a wide range of industries.
          </p>
        </div>

        {/* Team Section */}
        <div className="mt-4">
          <h4 className="fw-bold">👨‍💻 Meet Our Team</h4>
          <p>
            We are a passionate team of developers, designers, and innovators who believe in the power of technology to transform lives.
          </p>
        </div>

        {/* Contact Section */}
        <div className="mt-4">
          <h4 className="fw-bold">📩 Contact Us</h4>
          <p>
            Have questions? Feel free to reach out to us at:
            <br />
            <strong>Email:</strong> support@example.com
            <br />
            <strong>Phone:</strong> +20 123 456 789
          </p>
        </div>
      </div>
    </div>
  );
};