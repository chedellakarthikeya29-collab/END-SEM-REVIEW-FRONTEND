import React from 'react';

export default function AnswerScripts() {
    return (
        <div className="content-section active" id="answer-scripts">
            <h2 className="section-title">Answer Scripts</h2>
            <div className="info-card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Exam</th>
                            <th>Course</th>
                            <th>Date</th>
                            <th>Marks Obtained</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Midterm</td>
                            <td>Mathematics</td>
                            <td>15 Oct 2023</td>
                            <td>88/100</td>
                            <td>
                                <button className="btn btn-primary">View Script</button>
                            </td>
                        </tr>
                        <tr>
                            <td>Midterm</td>
                            <td>Physics</td>
                            <td>17 Oct 2023</td>
                            <td>80/100</td>
                            <td>
                                <button className="btn btn-primary">View Script</button>
                            </td>
                        </tr>
                        <tr>
                            <td>Midterm</td>
                            <td>Computer Science</td>
                            <td>20 Oct 2023</td>
                            <td>90/100</td>
                            <td>
                                <button className="btn btn-primary">View Script</button>
                            </td>
                        </tr>
                        <tr>
                            <td>Assignment 1</td>
                            <td>Mathematics</td>
                            <td>05 Sep 2023</td>
                            <td>85/100</td>
                            <td>
                                <button className="btn btn-primary">View Script</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

