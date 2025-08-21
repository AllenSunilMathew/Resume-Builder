import React from 'react'
import Preview from '../Components/Preview'
import Steps from '../Components/Steps'

function UserForm() {
 const [userInput, setUserInput] = React.useState({
    personalDetails: {
      name: '',
      jobTitle: '',
      location: '',
      email: '',
      phoneNumber: '',
      githubLink: '',
      linkedinLink: '',
      portfolioLink: ''
    },
    educationDetails: {
      course: '',
      college: '',
      univercity: '',
      year: ''

    },
    experience: {
      jobRole: '',
      company: '',
      jobLocation: '',
      duration: '',

    },
    skill: [],
    summary: ''


  })

  return (
    <>
      <div className='container'>
        <div className='row p-5'>
          <div className='col-6'>
            
              <Steps userInput={userInput} setUserInput={setUserInput}/>
          </div>
          <div className='col-6'>
            <Preview userInput={userInput} />
          </div>
        </div>

      </div>

    </>
  )
}

export default UserForm
