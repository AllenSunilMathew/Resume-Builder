import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
      <section id='part1' style={{ width: '100%', overflowX: 'hidden', height: '450px', backgroundImage: "url('https://png.pngtree.com/background/20230528/original/pngtree-the-resume-template-is-shown-on-the-table-picture-image_2782400.jpg')", backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundAttachment: 'fixed' }} >
        <div className="row pt-5">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 text-center py-5 my-5 box border border-dark rounded" style={{ backgroundColor: "rgb(255,255,255,0.3" }}>
            <h3>Desiged to get Hierd</h3>
            <h4>Your Skills,Your Story , Your Next Job - all in come</h4>

            <Link to={'/resume'}> <button className='btn btn-primary rounded'>Make Your Resume</button></Link>
          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>
      {/* 2nd section */}
      <section className='tools'>
        <h1 className='text-center'>TOOLS</h1>
        <div className='row ms-1 px-3'>

          <div className='tool-content col-12 col-md-6'>
            <h4>Resume</h4>
            <p>Create Unlimited new resumes and easily edit them afterwards</p>
            <h4>
              Jobs
            </h4>
            <p>Automatically recieve new and relavant job posting</p>
            <h4>Application</h4>
            <p>Effortlessly manage and track your job application in an organised manner</p>
          </div>
          <div className='tool-image col-12 col-md-6'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJQOOhhMm-0aVGyf22GXteqDv_DyCtQ8gusQ&s" alt="image" />
          </div>
        </div>
      </section>

      <section className='tool' style={{ width: '100%', overflowX: 'hidden', height: '450px', backgroundImage: "url('https://png.pngtree.com/background/20230528/original/pngtree-the-resume-template-is-shown-on-the-table-picture-image_2782400.jpg')", backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundAttachment: 'fixed' }} >
      </section>
      <section id='part4' className='tesimonial container-fluid p-5'>
        <h1 className='text-center'>Testimonial</h1>
        <div className='row'>
          <div className='tesimonial-content col-12 col-md-6 d-flex align-items-center justify-content-center flex-column '>

            <div>
              <h4>Trusted by Professionals</h4>

              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae at unde eveniet! Animi, unde eveniet commodi enim odio voluptatum a? Illo, deleniti? Saepe numquam vel, quaerat dolor quod optio quos! Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae facere est sapiente unde atque cum illo fuga quam magnam deleniti quas dolorum, velit eum! Voluptatem quaerat labore nesciunt tenetur magnam.</p>
              
            </div>

          </div>
          <div className='tesimonial-image  col-12 col-md-6'>
            <div className="row row-gap-2">
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN0fMNCa8OuzUIQCkYbZoAc5dT0TSOGHQHRw&s" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd4eBLJ7vpy1_8bUK6gphgMfhQDcV5UieW1g&s" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN0fMNCa8OuzUIQCkYbZoAc5dT0TSOGHQHRw&s" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN0fMNCa8OuzUIQCkYbZoAc5dT0TSOGHQHRw&s" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Qx3OlV-4FBqJDV5x234__0JoqNzr0c3GOQ&s" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Qx3OlV-4FBqJDV5x234__0JoqNzr0c3GOQ&s" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Qx3OlV-4FBqJDV5x234__0JoqNzr0c3GOQ&s" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1Qx3OlV-4FBqJDV5x234__0JoqNzr0c3GOQ&s" alt="" />
              </div>

              <div className="col-3">
                <img width={"100%"} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000" alt="" />
              </div>
              <div className="col-3">
                <img width={"100%"} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default LandingPage