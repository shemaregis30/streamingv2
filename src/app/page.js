'use client'
import Image from "next/image";
import styles from "./page.module.css";
import Banner from "@/components/images/Banner";
import MovieShowcase, { MovieShowcaseTall } from "@/components/sections/MovieShowcase";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/auth/firebase";
import { useState, useEffect } from "react";
import { useActiveUser } from "@/context/userContext";

export default function Home() {
  const [signedIn, setSignedIn] = useState(null)
  const {activeUser, setActiveUser} = useActiveUser()
    useEffect(() => {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          // User is signed in, see docs for a list of available properties
          // https://firebase.google.com/docs/reference/js/auth.user
          const uid = user.uid;
          // ...
          // console.log(uid)
          setSignedIn(true)
          setActiveUser(uid)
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
          <HomePage />
        </div>
      )
    }
}


function HomePage(){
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
      <MovieShowcaseTall />
      <MovieShowcase />
      <MovieShowcase />
      <MovieShowcase />
      <MovieShowcase />
    </div>
  )
}






