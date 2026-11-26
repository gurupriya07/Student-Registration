
function StudentForm({
  student,
  handleChange,
  handleSubmit,
  editingIndex,
  handleCancel
}) {
  return (
    <form className="student-form" onSubmit={handleSubmit}>

      <div className="input-grid">

        <div className="input-group">
          <label>Student Name <span>*</span></label>
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            placeholder="Enter full name"
            required
          />
        </div>

        <div className="input-group">
          <label>Register Number <span>*</span></label>
          <input
            type="text"
            name="regNo"
            value={student.regNo}
            onChange={handleChange}
            placeholder="Enter register number"
            required
          />
        </div>

        <div className="input-group">
          <label>Email Address <span>*</span></label>
          <input
            type="email"
            name="email"
            value={student.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            required
          />
        </div>

        <div className="input-group">
          <label>Phone Number <span>*</span></label>
          <input
            type="tel"
            name="phone"
            value={student.phone}
            onChange={handleChange}
            placeholder="10 digit mobile number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />
        </div>

        <div className="input-group">
          <label>Department <span>*</span></label>
          <select
            name="department"
            value={student.department}
            onChange={handleChange}
            required
          >
            <option value="">Choose Department</option>
            <option value="CSE">Computer Science (CSE)</option>
            <option value="AIDS">AI & Data Science</option>
            <option value="IT">Information Technology</option>
            <option value="ECE">Electronics (ECE)</option>
          </select>
        </div>

        <div className="input-group">
          <label>Academic Year <span>*</span></label>
          <select
            name="year"
            value={student.year}
            onChange={handleChange}
            required
          >
            <option value="">Choose Academic Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
        </div>

        <div className="input-group full-width">
          <label>Gender <span>*</span></label>
          <select
            name="gender"
            value={student.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {editingIndex !== null
            ? "Update Student →"
            : "Register Student →"}
        </button>

        {editingIndex !== null && (
          <button
            type="button"
            className="cancel-btn"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </div>

    </form>
  );
}

export default StudentForm;
