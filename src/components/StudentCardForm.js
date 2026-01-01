import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase/firebaseConfig';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs,
  updateDoc,
  doc
} from 'firebase/firestore';
import { FaUser, FaIdCard, FaUniversity, FaCalendar, FaPhone, FaMapMarker } from 'react-icons/fa';

const StudentCardForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    department: '',
    enrollmentYear: '',
    graduationYear: '',
    phone: '',
    address: '',
    bloodGroup: '',
    parentName: '',
    parentContact: ''
  });
  const [loading, setLoading] = useState(false);
  const [existingCard, setExistingCard] = useState(null);
  const navigate = useNavigate();

  const departments = [
    'Computer Science',
    'Information Technology',
    'Electronics & Communication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
    'Business Administration',
    'Commerce',
    'Arts'
  ];

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  useEffect(() => {
    checkExistingCard();
  }, []);

  const checkExistingCard = async () => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      const q = query(collection(db, 'studentCards'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        setExistingCard({ id: doc.id, ...doc.data() });
        setFormData(doc.data());
      }
    } catch (error) {
      console.error('Error checking existing card:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const user = auth.currentUser;
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const cardData = {
        ...formData,
        userId: user.uid,
        userEmail: user.email,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      if (existingCard) {
        await updateDoc(doc(db, 'studentCards', existingCard.id), cardData);
        alert('Student card updated successfully!');
      } else {
        await addDoc(collection(db, 'studentCards'), cardData);
        alert('Student card created successfully!');
      }
      
      navigate('/dashboard');
    } catch (error) {
      console.error('Error saving student card:', error);
      alert('Error saving student card. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-header">
          <h1>{existingCard ? 'Update Your Student Card' : 'Create Student Card'}</h1>
          <p>Fill in your details to generate your student identity card</p>
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          <div className="form-grid">
            {/* Personal Information */}
            <div className="form-section">
              <h3><FaUser /> Personal Information</h3>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Student ID *</label>
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  placeholder="e.g., CS2023001"
                  required
                />
              </div>

              <div className="form-group">
                <label>Blood Group</label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                >
                  <option value="">Select Blood Group</option>
                  {bloodGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Academic Information */}
            <div className="form-section">
              <h3><FaUniversity /> Academic Information</h3>
              <div className="form-group">
                <label>Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Enrollment Year *</label>
                <input
                  type="number"
                  name="enrollmentYear"
                  value={formData.enrollmentYear}
                  onChange={handleChange}
                  placeholder="e.g., 2023"
                  min="2000"
                  max="2030"
                  required
                />
              </div>

              <div className="form-group">
                <label>Expected Graduation Year</label>
                <input
                  type="number"
                  name="graduationYear"
                  value={formData.graduationYear}
                  onChange={handleChange}
                  placeholder="e.g., 2027"
                  min="2020"
                  max="2040"
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="form-section">
              <h3><FaPhone /> Contact Information</h3>
              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 234 567 8900"
                  required
                />
              </div>

              <div className="form-group">
                <label><FaMapMarker /> Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete address"
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label>Parent/Guardian Name</label>
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  placeholder="Parent/Guardian name"
                />
              </div>

              <div className="form-group">
                <label>Parent Contact</label>
                <input
                  type="tel"
                  name="parentContact"
                  value={formData.parentContact}
                  onChange={handleChange}
                  placeholder="Parent contact number"
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="cancel-btn"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="submit-btn"
            >
              {loading ? (
                <>
                  <div className="spinner-small"></div>
                  {existingCard ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                existingCard ? 'Update Card' : 'Create Card'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentCardForm;