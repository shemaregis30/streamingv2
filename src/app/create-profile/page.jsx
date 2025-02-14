import React from 'react'
import Add from '@/assets/Add.png'
import Image from 'next/image'
function CreateProfile() {
  return (
        <div style={{
            width: '100vw',
            height: '100vh',
            overflowY: 'scroll',
            overflowX: 'hidden',
            zIndex: '10',
            position: 'absolute',
            background: '#141414',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '20px'
          }}>
            <div style={{
                height: '80px',
                width: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer'
            }}>
                <Image src={Add} alt='Add-Icon'/>
            </div>
            <input type='text' placeholder='Enter profile name' style={{
                height: '40px',
                width: '300px',
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: 'rgba(253, 253, 253, 0.2) 0px 7px 29px 0px',
                borderRadius: '5px',
                padding: '0 5px',
                outline: 'none',
                color: 'white'
         }}/>
          </div>
  )
}

export default CreateProfile