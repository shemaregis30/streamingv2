'use client'

import React, { useEffect, useState } from 'react'
import Google from '@/assets/Google.png'
import Image from 'next/image'
import { onAuthStateChanged,createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signInWithPopup, signInWithRedirect } from 'firebase/auth'
import { auth, provider } from '@/auth/firebase'
import { BigText, MediumText, SmallText } from '@/components/text/Texts'
import Link from 'next/link'
import { useRouter } from 'next/router'
function Login() {
  const [signedIn, setSignedIn] = useState(null)

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const uid = user.uid;
        // ...
        console.log(uid)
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
  if(signedIn){
    window.location.href = '/profiles'
  }
  if(signedIn == false){
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        width: '100vw'
      }}>
        <SignUpForm />
      </div>
    )
  }  
}

export default Login


function loginUser(){
  signInWithPopup(auth, provider).then((user) => {
    console.log(user)
  })
}

function SignInButton(){

  return (
    <button onClick={loginUser} style={{
      display: 'flex',
      gap: '5px',
      padding: '3px 8px',
      alignItems: 'center',
      background: 'white',
      borderRadius: '5px',
      color: 'black',
      cursor: 'pointer'
    }}>
      <Image alt='Google logo' src={Google} style={{
        height: '16px',
        width: '16px',
        objectFit: 'cover'
      }}/>
      <p style={{
        fontSize: '.85rem'
      }}>Sign in with google</p>
    </button>
  )
}


function SignUpForm(){
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [signedIn, setSignedIn] = useState(null)
  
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
    if(signedIn){
      window.location.href = '/'
    }
    if(signedIn == false){
      return ( 
        <form style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          width: '30vw'
        }}>
          <BigText text="Login"/>
          <MediumText text="You can sign in if you already have an account, or we'll help you create one"/>
          <input onChange={(e) => {
            setEmail(e.target.value)
          }} style={{
            height: '40px',
            outline: 'none',
            padding: '5px'
          }} type='email' placeholder='Enter your email'/>
          <input onChange={(e) => {
            setPassword(e.target.value)
          }} style={{
            height: '40px',
            outline: 'none',
            padding: '5px'
          }} type='password' placeholder='Enter your password'/>
          <button onClick={(e) => {
            e.preventDefault()
            try{
              signInWithEmailAndPassword(auth, email, password).then((user) => {
                console.log(user)
                window.location.href = '/profiles'
              })
            } catch(e){
              console.log(e)
            }
            // window.location.href = '/signup/onboarding'
          }} style={{
            height: '30px',
            background: 'black',
            border: 'none',
            outline: 'none',
            cursor: 'pointer',
            borderRadius: '3px'
          }}>Login</button>
          <SignInButton />
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px'
          }}>
            <SmallText text="Already have an account"/>
            <Link style={{
              fontSize: '.85rem',
              textDecoration: 'underline',
              color: 'blue'
            }} href='/signup'>Signup</Link>
          </div>
        </form>
      )}
}
