'use client'

import React from 'react'
import MovieShowcase from '@/components/sections/MovieShowcase'
import {MovieShowcaseTall} from '@/components/sections/MovieShowcase'
import Banner from '@/components/images/Banner'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/auth/firebase";
import { useState, useEffect } from "react";
function MlsScreen() {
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
      if(signedIn == false){
        window.location.href = '/login'
      }
      if(signedIn){
        return (
          <div style={{
              width: '100%',
              height: '100vh',
              overflowY: 'scroll',
              overflowX: 'hidden'
            }}>
              <MlsPage />
            </div>
        )
      }
}

export default MlsScreen




function MlsPage(){
    return(
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: "100%",
        gap: '10px'
      }}>
        <Banner />
        <MovieShowcase />
        <MovieShowcase />
        <MovieShowcase />
        <MovieShowcase />
        <MovieShowcase />
        <MovieShowcase />
        <MovieShowcase />
        <MovieShowcase />
      </div>
    )
  }