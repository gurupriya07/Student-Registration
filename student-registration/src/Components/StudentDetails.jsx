
function StudentDetails({ students, handleEdit, handleDelete }) {
  return (
    <div>

      <div className="students-heading">
        <div>
          <span className="section-tag">RECORD MANAGEMENT</span>
          <h2>Registered Students</h2>
          <p>View and manage all registered student records.</p>
        </div>

        <div className="total-badge">
          {students.length} Students
        </div>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">♧</div>
          <h3>No Students Registered</h3>
          <p>Student details will appear here after registration.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">

            <thead>
              <tr>
                <th>STUDENT</th>
                <th>REGISTER NO.</th>
                <th>DEPARTMENT</th>
                <th>YEAR</th>
                <th>EMAIL</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student, index) => (
                <tr key={student.regNo}>

                  <td>
                    <div className="student-name">
                      <div className="avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>{student.name}</strong>
                        <small>{student.gender}</small>
                      </div>
                    </div>
                  </td>

                  <td>{student.regNo}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>{student.email}</td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(index)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  );
}

export default StudentDetails;
