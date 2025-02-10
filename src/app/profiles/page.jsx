'use client'

import React, { useEffect, useState } from 'react'
import { getDoc, doc } from 'firebase/firestore'
import { db } from '@/auth/firebase'
import { useActiveUser } from '@/context/userContext'
import Profile from './Profile'

async function getProfiles(user) {
    if (!user) return null; 

    try {
        const ref = doc(db, 'users', user);
        const docSnap = await getDoc(ref);

        if (docSnap.exists()) {
            return docSnap.data()?.profiles || [];
        } else {
            console.error("No such document!");
            return [];
        }
    } catch (error) {
        console.error("Error fetching profiles:", error);
        return [];
    }
}

function Profiles() {
    const { activeUser } = useActiveUser();
    const [data, setData] = useState([]);

    useEffect(() => {
        if (activeUser) {
            getProfiles(activeUser).then(setData);
        }
    }, [activeUser]);

    return (
        <div style={{
            display: 'flex',
            gap: '30px',
            height: '100vh',
            width: '100vw',
            background: '#141414',
            position: 'absolute',
            zIndex: '10',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {data.length > 0 ? data.map((profile, index) => (
                <Profile key={index} data={profile} profile={profile.name} img={profile.profile_img} name={profile.name}/>
            )) : <p style={{ color: 'white' }}>Loading...</p>}
        </div>
    )
}

export default Profiles
