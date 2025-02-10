'use client'

import React from "react"
import { SmallText } from "@/components/text/Texts"

export default function Profile(props){
    
    const img = props.img
    return(
        <div onClick={(e) => {
            signOut(auth)
        }} style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '5px'
        }}>
            <img src={img} alt='Profile_picture' style={{
                height: '70px',
                width: '70px',
                objectFit: 'cover',
                borderRadius: '5px',
                cursor: 'pointer',
                border: '1px solid rgba(255,255,255, .4)'
            }} />
            <SmallText text={props.name}/>
        </div>
    )
}
