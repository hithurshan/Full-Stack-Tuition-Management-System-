import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TodaySchedule from '../components/tutor/TodaySchedule';

const actionButtonStyle = {
  border: '1px solid #bfdbfe',
  borderRadius: '12px',
  padding: '12px 18px',
  background: '#eff6ff',
  color: '#1d4ed8',
  fontWeight: 800,
  cursor: 'pointer',
  boxShadow: '0 8px 18px rgba(37, 99, 235, 0.12)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
};

const TutorTodaySchedulePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="form-box profile-shell">
        <div
          className="profile-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h2>Today Schedule</h2>
            <p className="profile-subtitle">
              View only your classes scheduled for today from the central timetable.
            </p>
          </div>
          <button
            type="button"
            style={actionButtonStyle}
            onClick={() => navigate('/tutor/my-classes')}
            onMouseEnter={(event) => {
              event.currentTarget.style.transform = 'translateY(-1px)';
              event.currentTarget.style.boxShadow = '0 12px 22px rgba(37, 99, 235, 0.16)';
              event.currentTarget.style.background = '#dbeafe';
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.transform = 'translateY(0)';
              event.currentTarget.style.boxShadow = '0 8px 18px rgba(37, 99, 235, 0.12)';
              event.currentTarget.style.background = '#eff6ff';
            }}
          >
            Back to My Classes
          </button>
        </div>
        <TodaySchedule tutorId={user?.id} />
      </div>
    </div>
  );
};

export default TutorTodaySchedulePage;
