import React from 'react';

export default function Timetable() {
    return (
        <div className="content-section active" id="timetable">
            <h2 className="section-title">Class Timetable</h2>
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
                            Mathematics<br />Room 101
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Physics<br />Room 205
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Mathematics<br />Room 101
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Computer Science<br />Lab 3
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Physics<br />Room 205
                        </div>
                    </div>

                    <div className="timetable-header">10:00-11:00</div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Computer Science<br />Lab 3
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Mathematics<br />Room 101
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Physics<br />Room 205
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Mathematics<br />Room 101
                        </div>
                    </div>
                    <div className="timetable-cell">
                        <div className="timetable-course">
                            Computer Science<br />Lab 3
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

