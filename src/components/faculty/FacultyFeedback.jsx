import React from 'react';

export default function FacultyFeedback() {
    function handleSubmit(e) {
        e.preventDefault();
        alert('Feedback submitted successfully!');
        e.target.reset();
    }

    return (
        <div className="content-section active" id="faculty-feedback">
            <h2 className="section-title">Faculty Feedback</h2>
            <div className="info-card">
                <h3>Provide Feedback</h3>
                <form id="feedback-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="feedback-faculty">Select Faculty</label>
                        <select id="feedback-faculty" className="form-control" required defaultValue="">
                            <option value="">-- Select Faculty --</option>
                            <option value="dr_sharma">Dr. Sharma - Mathematics</option>
                            <option value="dr_verma">Dr. Verma - Physics</option>
                            <option value="dr_singh">Dr. Singh - Computer Science</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="feedback-course">Course</label>
                        <select id="feedback-course" className="form-control" required defaultValue="">
                            <option value="">-- Select Course --</option>
                            <option value="math101">Mathematics - Calculus</option>
                            <option value="phys101">Physics - Mechanics</option>
                            <option value="cs101">Computer Science - Data Structures</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="feedback-rating">Overall Rating</label>
                        <select id="feedback-rating" className="form-control" required defaultValue="">
                            <option value="">-- Select Rating --</option>
                            <option value="5">Excellent</option>
                            <option value="4">Very Good</option>
                            <option value="3">Good</option>
                            <option value="2">Fair</option>
                            <option value="1">Poor</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="feedback-comments">Comments/Suggestions</label>
                        <textarea
                            id="feedback-comments"
                            className="form-control"
                            rows={5}
                            placeholder="Provide your feedback and suggestions..."
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Submit Feedback
                    </button>
                </form>
            </div>
        </div>
    );
}

