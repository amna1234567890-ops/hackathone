import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentCard from './StudentCard';

import { auth, db } from '../firebase/firebaseConfig';
import { 
  collection, 
  getDocs, 
  query, 
  where, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { 
  FaSignOutAlt, 
  FaUserEdit, 
  FaDownload, 
  FaTrash, 
  FaSearch,
  FaUserGraduate,
  FaCalendarAlt,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Dashboard = () => {
  const [studentCard, setStudentCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    fetchStudentCard(currentUser.uid);
  }, [navigate]);

  const fetchStudentCard = async (userId) => {
    try {
      const q = query(collection(db, 'studentCards'), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        setStudentCard({ id: doc.id, ...doc.data() });
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching student card:', error);
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleDeleteCard = async () => {
    if (!studentCard || !window.confirm('Are you sure you want to delete your student card?')) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'studentCards', studentCard.id));
      setStudentCard(null);
      alert('Student card deleted successfully!');
    } catch (error) {
      console.error('Error deleting card:', error);
      alert('Error deleting card. Please try again.');
    }
  };

  const downloadCardAsPDF = () => {
    const cardElement = document.getElementById('student-card');
    
    html2canvas(cardElement, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [86, 54] // ID card size in mm
      });
      
      const imgWidth = 86;
      const imgHeight = 54;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`student-card-${studentCard.studentId}.pdf`);
    });
  };

  const downloadCardAsImage = () => {
    const cardElement = document.getElementById('student-card');
    
    html2canvas(cardElement, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true
    }).then(canvas => {
      const link = document.createElement('a');
      link.download = `student-card-${studentCard.studentId}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>
            <FaUserGraduate /> Student Portal Dashboard
          </h1>
          <p className="user-email">
            <FaEnvelope /> {user?.email}
          </p>
        </div>
        <div className="header-right">
          <button 
            onClick={() => navigate('/create-card')}
            className="btn-primary"
          >
            <FaUserEdit /> {studentCard ? 'Edit Card' : 'Create Card'}
          </button>
          <button 
            onClick={handleLogout}
            className="btn-secondary"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <FaUserGraduate />
            </div>
            <div className="stat-content">
              <h3>Status</h3>
              <p className="stat-value">
                {studentCard ? 'Card Active' : 'No Card'}
              </p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FaCalendarAlt />
            </div>
            <div className="stat-content">
              <h3>Student ID</h3>
              <p className="stat-value">
                {studentCard?.studentId || 'Not Assigned'}
              </p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <FaPhone />
            </div>
            <div className="stat-content">
              <h3>Department</h3>
              <p className="stat-value">
                {studentCard?.department || 'Not Specified'}
              </p>
            </div>
          </div>
        </div>

        {/* Student Card Display */}
        <div className="card-container">
          <div className="section-header">
            <h2>Your Student Identity Card</h2>
            <div className="card-actions">
              {studentCard && (
                <>
                  <button 
                    onClick={downloadCardAsImage}
                    className="btn-primary"
                  >
                    <FaDownload /> Download as Image
                  </button>
                  <button 
                    onClick={downloadCardAsPDF}
                    className="btn-secondary"
                  >
                    <FaDownload /> Download as PDF
                  </button>
                </>
              )}
            </div>
          </div>

          {studentCard ? (
            <div className="student-card-wrapper">
              {/* Printable Card */}
              <div id="student-card" className="printable-card">
                <div className="card-header">
                  <div className="university-logo">
                    <FaUserGraduate />
                  </div>
                  <div className="university-info">
                    <h2>University Student Portal</h2>
                    <p>Official Student Identity Card</p>
                  </div>
                </div>

                <div className="card-content">
                  <div className="student-photo">
                    <div className="photo-placeholder">
                      <FaUserGraduate />
                    </div>
                  </div>
                  
                  <div className="student-details">
                    <div className="detail-row">
                      <span className="detail-label">Name:</span>
                      <span className="detail-value">{studentCard.fullName}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Student ID:</span>
                      <span className="detail-value">{studentCard.studentId}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Department:</span>
                      <span className="detail-value">{studentCard.department}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Enrollment:</span>
                      <span className="detail-value">{studentCard.enrollmentYear}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Phone:</span>
                      <span className="detail-value">{studentCard.phone}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Blood Group:</span>
                      <span className="detail-value">{studentCard.bloodGroup || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                <div className="card-footer">
                  <div className="validity">
                    <p>Valid until: {parseInt(studentCard.enrollmentYear) + 4}</p>
                  </div>
                  <div className="signature">
                    <p>Registrar Signature</p>
                  </div>
                </div>
              </div>

              {/* Delete Button */}
              <button 
                onClick={handleDeleteCard}
                className="delete-card-btn"
              >
                <FaTrash /> Delete Card
              </button>
            </div>
          ) : (
            <div className="no-card-message">
              <div className="empty-state">
                <FaUserGraduate className="empty-icon" />
                <h3>No Student Card Found</h3>
                <p>Create your student identity card to access all features</p>
                <button 
                  onClick={() => navigate('/create-card')}
                  className="btn-primary"
                >
                  Create Student Card
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Additional Information */}
        {studentCard && (
          <div className="additional-info">
            <h3>Additional Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <strong>Address:</strong>
                <p>{studentCard.address}</p>
              </div>
              <div className="info-item">
                <strong>Parent/Guardian:</strong>
                <p>{studentCard.parentName || 'Not specified'}</p>
              </div>
              <div className="info-item">
                <strong>Parent Contact:</strong>
                <p>{studentCard.parentContact || 'Not specified'}</p>
              </div>
              <div className="info-item">
                <strong>Card Created:</strong>
                <p>{new Date(studentCard.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;