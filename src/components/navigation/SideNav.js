'use client'

import Search from '@/assets/Search.png'
import Image from 'next/image'
import Link from 'next/link'
import Home from '@/assets/Home.png'
import AppleTV from '@/assets/AppleTV.png'
import MLS from '@/assets/MLS.png'
import Store from '@/assets/Store.png'
import Library from '@/assets/Library.png'
import I4K from '@/assets/4K.png'
import Recent from '@/assets/Recent.png'
import Rentals from '@/assets/Rentals.png'
import TV from '@/assets/TV.png'
import Movies from '@/assets/Movies.png'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, db } from '@/auth/firebase'
import { useActiveUser } from '@/context/userContext'
import { getUser } from '@/app/page'
import { doc, getDoc } from 'firebase/firestore'

async function getProfiles(user) {
    if (!user) return []; // Return empty array instead of null

    try {
        const ref = doc(db, 'users', user);
        const docSnap = await getDoc(ref);
        return docSnap.exists() ? docSnap.data()?.profiles || [] : [];
    } catch (error) {
        console.error("Error fetching profiles:", error);
        return [];
    }
}




function SideNav() {
    const searchTerm = usePathname()
    const [signedIn, setSignedIn] = useState(null)
    const {activeUser, setActiveUser} = useActiveUser()
    const profile = window.localStorage.getItem("userData")
    const [data, setData] = useState([]);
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
  useEffect(() => {
            if (activeUser) {
                getProfiles(activeUser).then(setData);
                
            }
        }, [activeUser]);
  if(signedIn === null){
    return <div>Loading</div>
  }
  if(signedIn == false){
    return <div></div>
  }
  if(signedIn){ 
    const profile = JSON.parse(localStorage.getItem("userData"))
    console.log(profile)
    return (
        <div style={{
            height: '100vh',
            width: '220px',
            background: '#1D2027',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '10px 7px'
        }}>
        {
            data.filter(item => profile && item.name === profile.name).map((logo, key) => {
                return <Logo key={key} src={logo.profile_img}/>
            })
        }
        <SearchBar />
        <div>
            <NavBtn isActive={searchTerm == '/' ? true : false} src={Home} href='/' title="Home"/>
            <NavBtn isActive={searchTerm == '/apple-originals' ? true : false} src={AppleTV} href='/apple-originals' title="Apple TV+"/>
            <NavBtn isActive={searchTerm == '/mls' ? true : false} src={MLS} href='/mls' title="MLS Season pass" />
            <NavBtn isActive={searchTerm == '/store' ? true : false} src={Store} href='/store' title="Store" />
            <NavBtn isActive={searchTerm == '/library' ? true : false} src={Library} href='/library' title="Library" />
            {/* <div style={{
                padding: '0 0 0 25px',
                display: 'none'
            }}>
                <NavBtn isActive={true} src={Recent} title="Recently Added"/>
                <NavBtn isActive={false} src={Movies} title="Movies" />
                <NavBtn isActive={false} src={TV} title="TV Shows" />
                <NavBtn isActive={false} src={I4K} title="4K HDR" />
                <NavBtn isActive={false} src={Rentals} title="Rentals" />
            </div> */}
        </div>
        </div>
    )}
}

export default SideNav


function SearchBar(){
    return(
        <div style={{
            width: '100%',
            height: '24px',
            background: '#2A2B2F',
            borderRadius: '5px',
            border: '1px solid  #3E3F44',
            display: 'flex',
            alignItems: 'center',
            padding: '0 2px',
        }}>
            <input type='text' style={{
                height: '100%',
                width: '100%',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                padding: '0 5px'
            }} placeholder='Search..'/>
            <Image src={Search} style={{
                height: '.85rem',
                width: '.85rem'
            }} alt='Search'/>
        </div>
    )
}

function NavBtn(props){
    return(
        <Link className='nav-btn' href={props.href} style={{
            display: 'flex',
            gap: '10px',
            width: '100%',
            alignItems: 'center',
            padding: '7px 8px',
            cursor: 'pointer',
            background: `${props.isActive ? '#2D2E32' : 'transparent'}`,
            borderRadius: '3px',
            position: 'relative'
        }}>
            <Image src={props.src} style={{
                height: '1.15rem',
                width: '1.15rem',
                objectFit: 'cover'

            }} alt='Search'/>
            <p style={{
                fontSize: '.75rem'
            }}>{props.title}</p>
            <div style={{
                height: '50%',
                width: '3px',
                background: `${props.isActive ? '#2973B2' : 'transparent'}`,
                borderRadius: '0 10px 10px 0',
                position: 'absolute',
                top: '50%',
                left: '0',
                transform: 'translateY(-50%)'
            }}>

            </div>
        </Link>
    )
}

function Logo(props){
    return(
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            width: "100%",
            alignItems: 'center',
        }}>
            <div style={{
                display: 'flex',
                gap: '5px',
                alignItems: 'center',
                cursor: 'pointer'
            }}>
                <Image alt='Logo' src={AppleTV}  style={{
                    height: '1.25rem',
                    width: '1.25rem',
                    objectFit: 'cover'
                }}/>
                <p style={{
                    fontSize: '.65rem',
                    color: 'rgba(255,255,255,0.5)'
                }}>Apple TV</p>
            </div>
            <div>
                <img src={props.src} style={{
                    height: '40px',
                    width: '40px',
                    borderRadius: '4px',
                    objectFit: 'cover',
                    cursor: 'pointer'
                }}/> 
            </div>
        </div>
    )
}