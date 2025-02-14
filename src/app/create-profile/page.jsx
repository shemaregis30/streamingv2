'use client'

import React, { useState } from 'react'
import Add from '@/assets/Add.png'
import Image from 'next/image'
import { BigText } from '@/components/text/Texts'
function CreateProfile() {
  const [showCharacters, setShowCharacters] = useState(false)
  return (
        <div style={{
            width: '100vw',
            minHeight: '100vh',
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
            <div onClick={() => setShowCharacters((prev) => !prev)} style={{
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
         {
            showCharacters ? <Characters /> : null
         }
          </div>
  )
}

export default CreateProfile


const Characters = () => {
  return (
    <div style={{
      width: '100vw',
      position: 'absolute',
      top: '0',
      left: '0',
      bottom: '0',
      right: '0',
      zIndex: '20',
      padding: '10px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      background: 'black'
    }}>
      <CharactersShowcase />
      <CharactersShowcase />
      <CharactersShowcase />
      <CharactersShowcase />
    </div>
  )
}

const CharactersShowcase = () => {
  return (
    <div style={{
      padding: '10px 10px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
  }}>
    <BigText text="Marvel"/>
    <CharacterSection />
  </div>
  )
}

function CharacterSection(){
  return (
      <div style={{
          display: 'flex',
          gap: '20px',
      }}>
          <Character />
          <Character />
          <Character />
          <Character />
          <Character />
          <Character />
          <Character />
          <Character />
          <Character />
          <Character />
          <Character />
      </div>
  )
}

function Character(){
    return(
        <div style={{
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
                <Image
                    style={{
                        height: '140px',
                        width: '140px',
                        objectFit: 'cover',
                        borderRadius: '100%',
                    }}
                    width={140}
                    height={140}
                    src={"/movies/vikings-small-banner.jpg"}
                    alt='Image'
                />
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                }}>
                    <div>
                        <p style={{
                            fontSize: '.65rem'
                        }}>Rangnar Lothbrok</p>
                    </div>
                </div>
            </div>
    )
}