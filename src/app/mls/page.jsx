'use client'

import React from 'react'
import MovieShowcase from '@/components/sections/MovieShowcase'
import {MovieShowcaseTall} from '@/components/sections/MovieShowcase'
import Banner from '@/components/images/Banner'
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/auth/firebase";
import { useState, useEffect } from "react";
import { useActiveUser } from '@/context/userContext'
import { doc, getDoc } from 'firebase/firestore'




export async function getUser(user) {
  if (!user) return null; 

  try {
      const ref = doc(db, 'users', user);
      const docSnap = await getDoc(ref);

      if (docSnap.exists()) {
        console.log(docSnap.data() || [])
          return docSnap.data() || [];
      } else {
          console.error("No such document!");
          return [];
      }
  } catch (error) {
      console.error("Error fetching profiles:", error);
      return [];
  }
}



function MlsScreen() {
  const [signedIn, setSignedIn] = useState(null)
  const {activeUser, setActiveUser} = useActiveUser()
  const [data, setData] = useState([]);
    
      useEffect(() => {
        onAuthStateChanged(auth, (user) => {
          if (user) {
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/auth.user
            const uid = user.uid;
            // ...
            console.log(uid)
            setSignedIn(true)
            setActiveUser(uid)
          } else {
            console.log("signed out")
            setSignedIn(false)
          }
        });
      }, [signedIn])
      useEffect(() => {
                  if (activeUser) {
                      getUser(activeUser).then(setData);
                      
                  }
              }, [activeUser]);
      if(signedIn === null){
        return <div>Loading</div>
      }
      if(signedIn == false){
        window.location.href = '/login'
      }
      if(signedIn && data.paid == "false"){
        window.location.href = '/onboarding'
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