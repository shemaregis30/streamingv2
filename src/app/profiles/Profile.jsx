'use client'

import React, { useEffect, useState } from "react"
import { MediumText, SmallText } from "@/components/text/Texts"
import { signOut } from "firebase/auth"
import { auth } from "@/auth/firebase"
import { useActiveProfile } from "@/context/userContext"


export default function Profile(props){
    const {activeProfile,setActiveProfile} = useActiveProfile()
    const img = props.img
    const activeProfileInfo = {
        "name": props.name,
    };
    return(
        <div onClick={(e) => {
            setActiveProfile(props.profile)
            localStorage.setItem("userData", JSON.stringify(activeProfileInfo)),
            window.location.href = "/"
        }} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '5px'
        }}>
            <img src={props.img} alt='Profile_picture' style={{
                height: '100px',
                width: '100px',
                objectFit: 'cover',
                borderRadius: '5px',
                cursor: 'pointer',
                border: '1px solid rgba(255,255,255, .4)'
            }} />
            <MediumText text={props.name}/>
        </div>
    )
}
