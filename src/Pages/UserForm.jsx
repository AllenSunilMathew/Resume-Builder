import React from 'react'
import Preview from '../Components/Preview'
import Steps from '../Components/Steps'

function UserForm() {


  return (
    <>
      <div className='container'>
        <div className='row p-5'>
          <div className='col-6'>
            
            <Steps />
          </div>
          <div className='col-6'>
            <Preview />
          </div>
        </div>

      </div>

    </>
  )
}

export default UserForm
