'use client'

import React, { useEffect, useState } from 'react'
import Google from '@/assets/Google.png'
import Image from 'next/image'
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signInWithRedirect } from 'firebase/auth'
import { auth, db, provider } from '@/auth/firebase'
import { BigText, MediumText, SmallText } from '@/components/text/Texts'
import Link from 'next/link'
import { doc, setDoc } from 'firebase/firestore'
import { NextResponse } from 'next/server'
import { useRouter } from 'next/navigation'

function Login() {
  const [signedIn, setSignedIn] = useState(null)
  const [user, setUser] = useState({
    uid: "",
    email: "",
    uname: ""
  })
  const [userInfo, setUserInfo] = useState({})
    useEffect(() => {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          // User is signed in, see docs for a list of available properties
          // https://firebase.google.com/docs/reference/js/auth.user
          const uid = user.uid;
          // ...
          // console.log(uid)
          setSignedIn(true)
          setUser({
            uname: user.displayName,
            email: user.email,
            uid: uid
          })
          setUserInfo(user)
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
      console.log("SignedIn")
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
          <SignUpForm uname={user.uname} uid={user.uid} email={user.email}/>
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

function SignUpForm(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
     
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

     
      await createUser(user.uid, user.email, user.displayName || "New User");
      console.log("User created and added to Firestore");

      
      router.push('/onboarding'); 
    } catch (e) {
      setError(e.message);
      console.error("Error during sign-up:", e);
    }
  };

  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "30vw",
      }}
    >
      <BigText text="Create a password to start your membership" />
      <MediumText text="Just a few more steps and you're done! We hate paperwork, too." />
      <input
        onChange={(e) => setEmail(e.target.value)}
        style={{
          height: "40px",
          outline: "none",
          padding: "5px",
        }}
        type="email"
        placeholder="Enter your email"
      />
      <input
        onChange={(e) => setPassword(e.target.value)}
        style={{
          height: "40px",
          outline: "none",
          padding: "5px",
        }}
        type="password"
        placeholder="Enter your password"
      />
      {error && <SmallText text={error} style={{ color: "red" }} />}
      <label
        style={{
          display: "flex",
          gap: "5px",
        }}
      >
        <input type="checkbox" />
        <MediumText text="Do you agree to collection of user information" />
      </label>
      <button
        onClick={handleSignUp}
        style={{
          height: "30px",
          background: "black",
          border: "none",
          outline: "none",
          cursor: "pointer",
          borderRadius: "3px",
        }}
      >
        Sign Up
      </button>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        <SmallText text="Already have an account" />
        <Link
          style={{
            fontSize: ".85rem",
            textDecoration: "underline",
            color: "blue",
          }}
          href="/login"
        >
          Login
        </Link>
      </div>
    </form>
  );
}

async function createUser(uid, email, uname) {
  try {
    if (!uid || !email || !uname) {
      throw new Error("Missing required parameters: uid, email, or uname");
    }

    const userRef = doc(db, "users", uid);

    await setDoc(userRef, {
      device_usage: [{ device: "", last_used: "", location: "" }],
      email: email, // Use the email passed to the function
      liked_movies: [{ movie_id: "", movie_name: "" }],
      location: "",
      name: uname,
      preferences: {
        autoplay_next_episode: true,
        language: "English",
        subtitle_language: "English",
        subtitles: true,
        video_quality: "4K",
      },
      profile_picture:
        "https://us.oricon-group.com/upimg/detail/2000/2921/img660/ryomen-sukuna-jjk-EP6%20(1).jpg",
      profiles: [
        {
          age_restriction: "18+",
          name: uname,
          preferred_genres: [""],
          profile_id: "987654321",
          profile_img:
            "https://static.hbo.com/game-of-thrones-1-1920x1080.jpg",
        },
      ],
      subscription: {
        currency: "USD",
        plan: "",
        price: "",
        renewal_date: "",
        status: "Inactive",
      },
      watch_history: [{ episode: "", progress: "", title: "", watched_at: "" }],
    });

    console.log("✅ Account added successfully!");
  } catch (e) {
    console.error("❌ Error creating user:", e);
  }
}