import React from 'react';

export default function FacultyTimetable() {
    return (
        <div className="content-section active" id="faculty-timetable">
            <h2 className="section-title">Teaching Timetable</h2>
            <div className="info-card">
                <div className="timetable">
                    <div className="timetable-header">Time/Day</div>
                    <div className="timetable-header">Monday</div>
                    <div className="timetable-header">Tuesday</div>
                    <div className="timetable-header">Wednesday</div>
                    <div className="timetable-header">Thursday</div>
                    <div className="timetable-header">Friday</div>

                    <div className="timetable-header">9:00-10:00</div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Calculus (11-B)<br />Room 101
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Mechanics (11-A)<br />Room 205
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Calculus (11-C)<br />Room 104
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Office Hours<br />Faculty Room
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Lab Supervision<br />Lab 3
                        </div>
                    </div>

                    <div className="timetable-header">10:00-11:00</div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Data Structures (CS)<br />Lab 2
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Calculus (11-B)<br />Room 101
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Department Meeting<br />Conf Room
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Mechanics (11-A)<br />Room 205
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Research Time<br />Office
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

