'use client'

import React from 'react'
import Image from 'next/image'
import Add from '@/assets/Add.png'
import Silco from '@/assets/characters/Silco.jpg'
import BabaVoss from '@/assets/characters/BabaVoss.jpg'
import Silo from '@/assets/characters/Silo.jpg'
import Deadpool from '@/assets/characters/Deadpool.jpg'
import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@/auth/firebase'
function OnBoarding() { 
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState(Add)
  const [signedIn, setSignedIn] = useState(null)
  const Characters = [
    {
      name: 'Deadpool',
      img: Deadpool
    },
    {
      name: 'Silco',
      img: Silco
    }
  ]
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const uid = user.uid;
        // ...
        // console.log(uid)
        setSignedIn(true)
      } else {
        console.log("signed out")
        setSignedIn(false)
      }
    });
  }, [signedIn])
  if(signedIn === null){
    return <div>Loading</div>
  }
  if(signedIn == false){
    window.location.href = '/login'
  }
  if(signedIn == true){
      
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: "center",
          justifyContent: "center",
          height: '100vh',
          width: '100vw',
          backgroundColor: '#141414',
          gap: '20px',
          position: 'absolute',
          zIndex: '10'
        }}>
          {
            isOpen ? (
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                padding: '10px',
                display: 'flex',
                border: '1px solid rgba(255,255,255, .5)',
                gap: '10px',
                borderRadius: '8px',
                cursor: 'pointer'
              }}>
                {
                  Characters.map((character, key) => {
                    return (
                      <Image key={key} onClick={() => {
                        setSelected(character.img)
                        setIsOpen(false)
                      }} style={{
                        height: '70px',
                        width: '70px',
                        borderRadius: '5px',
                        objectFit: 'cover'
                      }} src={character.img} alt='Character'/>
                    )
                  })
                }
              </div>
            ) : null
          }
          <div onClick={() => {
            setIsOpen(true)
          }} style={{
            height: '100px',
            width: '100px',
            border: '1px solid rgba(255,255,255, .4)',
            borderRadius: '5px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}>
            <Image src={selected} alt='Add-icon' style={{
              height: `${selected != Add ? '100%' : '30px'}`,
              width: `${selected != Add ? '100%' : '30px'}`,
              objectFit: 'cover',
              borderRadius: '5px'
            }}/>
          </div>
          <InputContainer />
          <button onClick={() => {
            window.location.href = '/'
          }} style={{
            width: '250px',
            height: '30px',
            background: 'blue',
            border: 'none',
            outline: 'none',
            cursor: 'pointer',
            borderRadius: '3px'
          }}>Continue</button>
        </div>
      )}
}

export default OnBoarding


function InputContainer(){
  return (
      <input style={{
        height: '40px',
        width: '250px',
        padding: '5px',
        outline: 'none'
      }} type='text' placeholder='Profile Name'/>
  )
}