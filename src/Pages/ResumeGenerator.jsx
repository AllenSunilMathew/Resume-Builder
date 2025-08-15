import React from "react";
import { Link } from "react-router-dom";
import { GrNotes } from "react-icons/gr";
import { FaFileDownload } from "react-icons/fa";
const ResumeGenerator = () => {
  return (
    <div className="container text-center my-5">
      <h2>Create a job-winning Resume in minutes</h2>

      <div className="row justify-content-center my-4">
        {/* Step 1 */}
        <div className="col-md-4">
          <div className="card shadow-sm p-4">
            <div className="icon mb-3">
              <GrNotes />
            </div>
            <h5>Add your information</h5>
            <p>Add pre-written examples to each section</p>
            <strong>Step 1</strong>
          </div>
        </div>

        {/* Step 2 */}
        <div className="col-md-4">
          <div className="card shadow-sm p-4">
            <div className="icon mb-3">
              <FaFileDownload />
            </div>
            <h5>Download your Resume</h5>
            <p>Download and start applying</p>
            <strong>Step 2</strong>
          </div>
        </div>
      </div>

      
<Link to={'/userForm'}>
        <button className="btn btn-primary px-4">LET'S START</button>
  
</Link>    
</div>
  );
};

export default ResumeGenerator;