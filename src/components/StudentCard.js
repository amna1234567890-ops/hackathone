import React from 'react';
import { FaUserGraduate, FaCalendarAlt, FaPhone, FaMapMarker, FaTint } from 'react-icons/fa';

const StudentCard = ({ studentData, preview = false }) => {
  if (!studentData) {
    return (
      <div className="student-card-empty">
        <div className="empty-state">
          <FaUserGraduate className="empty-icon" />
          <h3>No Student Data Available</h3>
          <p>Please create a student card first</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`student-card ${preview ? 'preview' : ''}`} id="student-card">
      {/* Card Header */}
      <div className="card-header">
        <div className="university-logo">
          <FaUserGraduate />
        </div>
        <div className="university-info">
          <h2>University Student Portal</h2>
          <p>Official Student Identity Card</p>
          <p className="card-id">ID: {studentData.studentId}</p>
        </div>
        <div className="validity-badge">
          <span>Valid</span>
          <p>{studentData.enrollmentYear} - {parseInt(studentData.enrollmentYear) + 4}</p>
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body">
        {/* Student Photo Section */}
        <div className="student-photo-section">
          <div className="photo-container">
            <div className="photo-placeholder">
              {studentData.fullName?.charAt(0) || 'S'}
            </div>
            <div className="photo-label">Student Photo</div>
          </div>
          <div className="signature-container">
            <div className="signature-line"></div>
            <div className="signature-label">Registrar Signature</div>
          </div>
        </div>

        {/* Student Details */}
        <div className="student-details-section">
          <div className="detail-row">
            <div className="detail-label">
              <FaUserGraduate /> Full Name
            </div>
            <div className="detail-value">{studentData.fullName}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">
              <FaCalendarAlt /> Department
            </div>
            <div className="detail-value">{studentData.department}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">
              <FaCalendarAlt /> Enrollment Year
            </div>
            <div className="detail-value">{studentData.enrollmentYear}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">
              <FaPhone /> Contact
            </div>
            <div className="detail-value">{studentData.phone}</div>
          </div>

          <div className="detail-row">
            <div className="detail-label">
              <FaMapMarker /> Address
            </div>
            <div className="detail-value address">{studentData.address}</div>
          </div>

          {studentData.bloodGroup && (
            <div className="detail-row">
              <div className="detail-label">
                <FaTint /> Blood Group
              </div>
              <div className="detail-value blood-group">{studentData.bloodGroup}</div>
            </div>
          )}

          {/* Barcode Section */}
          <div className="barcode-section">
            <div className="barcode">
              <div className="barcode-line"></div>
              <div className="barcode-line short"></div>
              <div className="barcode-line"></div>
              <div className="barcode-line short"></div>
              <div className="barcode-line"></div>
              <div className="barcode-line short"></div>
              <div className="barcode-line"></div>
              <div className="barcode-line short"></div>
              <div className="barcode-line"></div>
            </div>
            <div className="barcode-number">{studentData.studentId}</div>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="card-footer">
        <div className="footer-left">
          <p className="footer-note">
            This card is property of University Student Portal.
            <br />
            Must be presented upon request.
          </p>
        </div>
        <div className="footer-right">
          <div className="emergency-contact">
            <strong>Emergency Contact:</strong>
            <p>{studentData.parentContact || 'N/A'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;