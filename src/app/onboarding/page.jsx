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
import { BigText, MediumText, SmallText } from '@/components/text/Texts'
import Link from 'next/link'
import Check from '@/assets/Check.png'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '@/auth/firebase'



function OnBoarding() { 
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState(Add)
  const [signedIn, setSignedIn] = useState(null)
  const [payOpen, setPayOpen] = useState(false)
  const [selectedPayPlan, setSelectedPayPlan] = useState({})
  const [uid, setUid] = useState("")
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
  const plans = [
    {
      name: 'Premium',
      perks: [
        "Unlimited ad-free movies, TV shows, and mobile games",
        "Watch on 2 supported devices at a time",
        "Watch in 1080p (Full HD)",
        "Download on 2 supported devices at a time",
        "Option to add 1 extra member who doesn't live with you"
      ],
      price: '₩13,500',
      popular: true
    },
    {
      name: 'Pro',
      perks: [
        "Unlimited ad-free movies, TV shows, and mobile games",
        "Watch on 4 supported devices at a time",
        "Watch in 4K (Ultra HD) + HDR + Netflix spatial audio ",
        "Download on 6 supported devices at a time",
        "Option to add up to 2 extra members who don't live with you"
      ],
      price: '₩17,000',
      popular: false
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
        setUid(uid)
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
          <BigText text="Choose the plan that's right for you" />
          <MediumText text="No pressure, cancel anytime" />
          <div style={{
            display: 'flex',
            gap: "5px"
          }}>
            {
              plans.map((plan, key) => {
                return <Plans key={key} name={plan.name} data={plan.perks} price={plan.price} popular={plan.popular} onClick={() => {
                  setPayOpen(true)
                  setSelectedPayPlan(plan)
                  console.log(plan)
                }}/>
              })
            }
          </div>
          <MediumText text="Apple TV+ is included for 3 months when you purchase an Apple device and redeem the offer within 90 days."/>
          {
            payOpen ? <Payment data={selectedPayPlan} uid={uid}/> : null
          }
        </div>
      )
  }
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

function Plans(props){
  return (
    <div style={{
      minHeight: "40vh",
      width: "350px",
      background: "#1c1c1c",
      borderRadius: "5px",
      display: "flex",
      flexDirection: 'column',
      padding: '10px',
      gap: '10px'
    }}>
      <div style={{
        display: "flex",
        gap: '5px'
      }}>
        <BigText text={props.name}/>
        {props.popular ? (
          <p style={{fontSize: ".65rem", background: "#11b1bb", padding: '2px 7px', borderRadius: "2px", display: 'flex', alignItems: 'center'}}>Popular</p>
        ): null}
      </div>
      <SmallText text="Free 7-day trial"/>
      <div>
        <BigText text={props.price}/>
        <SmallText text="Charged monthly"/>
      </div>
      <button onClick={props.onClick} style={{
        height: "30px",
        fontSize: '.75rem',
        width: '100%',
        border: 'none',
        background: 'white',
        color: 'black',
        borderRadius: '5px',
        cursor: 'pointer'
      }}>Choose Plan</button>
      <ul style={{
        listStyle: 'none',
        gap: '15px 10px',
        display: 'flex',
        flexDirection: 'column',
        padding: '10px'
      }}>
        {
          props.data.map((perk, key) => {
            return (
              <li key={key} style={{
                display: 'flex',
                gap: '5px'
              }}>
                <Image src={Check} alt='icon' style={{
                  height: '1rem',
                  width: '1rem'
                }}/>
                <MediumText text={perk}/>
              </li>
            )
          })
        }
      </ul>
    </div>
  )
}


function Payment(props){
  return(
    <div style={{
      height: "100vh",
      width: '250px',
      position: 'absolute',
      top: '0',
      right: '0',
      background: 'white',
      padding: '10px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    }}>
     <PaymentFieldInputContainer title="Email" type="email"/>
     <CardInput />
     <PaymentFieldInputContainer title="Card holder name" type="text"/>
     <CountrySelector />
     <PayBtn uid={props.uid}/>
     <SelectedPlan plan={props.data.name} price={props.data.price}/>
    </div>
  )
}

function PaymentFieldInputContainer(props){
  return (
     <label style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '5px',
      color: 'black',
      fontSize: '.65rem'
     }}>
        {props.title}
        <input type={props.type} style={{
          height: '30px',
          width: '100%',
          background: 'transparent',
          border: '1px solid rgba(20, 20, 20, 0.2)',
          boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
          borderRadius: '5px',
          padding: '0 5px',
          outline: 'none',
          color: 'black'
        }}/>
      </label>
  )
}

const PayBtn = (props) => {
  const userRef = doc(db, "users", props.uid);
  return (
    <button onClick={async () => {
      await updateDoc(userRef, {
        paid: "true"
      });
      window.location.href = '/profiles'
    }} style={{
      height: '30px',
      width: '100%',
      background: 'black',
      color: 'white',
      outline: 'none',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      gap: '10px',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      Pay
    </button>
  )
}


const CardInput = () => {
  return (
    <div style={{
      color: 'black',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '5px'
    }}>
      <label style={{
        fontSize: '.65rem'
      }}>
        Card Information
        <input placeholder='1234 1234 1234 1234' type='text' autoComplete='cc-number' style={{
          height: '30px',
          width: '100%',
          background: 'transparent',
          border: '1px solid rgba(20, 20, 20, 0.2)',
          boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
          borderRadius: '5px',
          padding: '0 5px',
          outline: 'none',
          color: 'black'
         }}/>
      </label>
      <div style={{
        display: 'flex',
        gap: '2px',
        width: '100%'
      }}>
        <input placeholder='CVC' maxLength={3}  type='text' style={{
          padding: '0 5px',
          width: '50px',
          height: '30px',
          background: 'transparent',
          border: '1px solid rgba(20, 20, 20, 0.2)',
          boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
          borderRadius: '5px',
          padding: '0 5px',
          outline: 'none',
          color: 'black'
        }}/>
        <input placeholder='MM/YY' type='text' style={{
          padding: '0 5px',
          flex: '1',
          width: '100%',
          height: '30px',
          background: 'transparent',
          border: '1px solid rgba(20, 20, 20, 0.2)',
          boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
          borderRadius: '5px',
          padding: '0 5px',
          outline: 'none',
          color: 'black'
        }}/>
      </div>
    </div>
  )
}


const CountrySelector = () => {
  return (
    <label style={{
      fontSize: '.65rem',
      color: 'black',
      display: 'flex',
      flexDirection: 'column',
      gap: '3px'
    }}>
      Country or Region
      <select style={{
          padding: '0 5px',
          width: '100%',
          height: '30px',
          background: 'transparent',
          border: '1px solid rgba(20, 20, 20, 0.2)',
          boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
          borderRadius: '5px',
          padding: '0 5px',
          outline: 'none',
          color: 'black',
          cursor: 'pointer'
        }}>
        <option>America</option>
        <option>Korea</option>
      </select>
      <input placeholder='ZIP' type='location' style={{
          padding: '0 5px',
          width: '100%',
          height: '30px',
          background: 'transparent',
          border: '1px solid rgba(20, 20, 20, 0.2)',
          boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
          borderRadius: '5px',
          padding: '0 5px',
          outline: 'none',
          color: 'black'
        }}/>
    </label>
  )
}
const SelectedPlan = (props) => {
  return (
    <div style={{
      height: '110px',
      width: '100%',
      background: '#141414',
      boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',
      borderRadius: '5px',
      padding: '10px',
      display: 'flex',
      flexDirection: 'column',
      gap: '5px'
    }}>
      <BigText text={props.plan}/>
      <MediumText text={props.price} />
      <SmallText text="Next billing date: 12/24/2025" />
      <Link style={{
        fontSize: '.75rem',
        color: 'rgba(154, 154, 240, 0.93)',
        textDecoration: 'underline'
      }} href="#">Terms and conditions apply</Link>
    </div>
  )
}