'use client'

import { db } from '@/auth/firebase';
import { useActiveUser } from '@/context/userContext';
import { collection, getDocs } from 'firebase/firestore';
import React, { useState, useEffect } from 'react';

async function getBanners() {
    const ref = collection(db, 'banners');
    const data = await getDocs(ref);
    return data.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
    }));
}

function Banner() {
    const [banner, setBanners] = useState([]);
    const { activeUser } = useActiveUser();

    const banners = [
        {
            name: 'Guardians of the Galaxy',
            link: '#',
            img: 'https://images-1.rakuten.tv/storage/snapshot/shot/133f7a38-1b96-46fc-a07d-fa7c1d355ead.jpeg',
            logo: 'https://lumiere-a.akamaihd.net/v1/images/au_gotgvol3_lg_2_33032a2a.png',
            studio: 'Marvel Studios',
            desc: 'Still reeling from the loss of Gamora, Peter Quill must rally his team to defend the universe and protect one of their own. If the mission is not completely successful, it could possibly lead to the end of the Guardians as we know them.'
        },
        {
            name: '1917',
            link: '#',
            img: 'https://cdna.artstation.com/p/assets/images/images/076/353/374/large/giant-thoughts-1917.jpg?1716815682',
            logo: 'https://amblin.com/wp-content/uploads/2019/07/1917_2020_logo-400x162.png',
            studio: 'Universal Pictures',
            desc: 'Two soldiers, assigned the task of delivering a critical message to another battalion, risk their lives for the job in order to prevent them from stepping right into a deadly ambush.'
        },
        {
            name: 'Interstellar',
            link: '#',
            img: 'https://moviusdudem.wordpress.com/wp-content/uploads/2014/11/interstellar.jpg',
            logo: null,
            studio: 'Warner bros',
            desc: 'When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.'
        }
    ];

    useEffect(() => {
        if (activeUser) {
            getBanners()
                .then((data) => {
                    console.log("Fetched banners:", data);
                    setBanners(data);
                })
                .catch((error) => {
                    console.error("Error fetching banners:", error);
                    setBanners(banners);
                });
        }
    }, [activeUser]);

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (banner.length > 0) {
            const interval = setInterval(() => {
                setCurrentIndex(prevIndex => (prevIndex + 1) % banner.length);
            }, 7000);

            return () => clearInterval(interval);
        }
    }, [banner]);

    return (
        <div style={{
            width: '100%',
            height: '80vh',
            overflow: 'hidden',
            display: 'flex',
            position: 'relative'
        }}>
            {banner.length > 0 && (
                <BannerWall
                    image={`/movies/${banner[currentIndex].banner}`}
                    studio={banner[currentIndex].studio}
                    desc={banner[currentIndex].desc}
                    logo={`/movies/${banner[currentIndex].title_banner}`}
                />
            )}
        </div>
    );
}

export default Banner;

function BannerWall(props) {
    return (
        <div style={{
            height: '80vh',
            width: '100%',
            position: 'relative'
        }}>
            <img style={{
                width: '100%',
                height: '80vh',
                objectFit: 'cover',
                transition: 'opacity 1s ease-in-out'
            }} src={props.image} />

            <div style={{
                position: 'absolute',
                padding: '10px 10px',
                width: '100%',
                bottom: '0',
                left: '0',
                zIndex: '10',
                background: 'rgba(0, 0, 0, 0.4)',
                boxShadow: '0 4px 30px rgba(0, 0, 0, 0.8)',
                backdropFilter: 'blur(13.4px)',
                WebkitBackdropFilter: 'blur(13.4px)',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px'
            }}>
                <p style={{
                    padding: '3px 5px',
                    fontSize: '.65rem',
                    borderRadius: '1px',
                    color: 'rgba(255, 255, 255, 0.53)'
                }}>{props.studio}</p>
                <ActionBtn title="Watch now" bg='white' color='black'/>
                <ActionBtn title="Add to Watchlist" bg='black' color='white'/>
                <p style={{
                    width: '400px',
                    fontSize: '.65rem',
                    color: 'rgba(255, 255, 255, 0.86)'
                }}>
                    {props.desc}
                </p>
                {
                    props.logo != null ? (
                        <img src={props.logo} style={{
                            position: 'absolute',
                            top: '30px',
                            right: '20px',
                            zIndex: '10',
                            height: '100px',
                            width: 'auto',
                            objectFit: 'cover'
                        }} />
                    ) : null
                }
            </div>
        </div>
    );
}

function ActionBtn(props) {
    return (
        <button style={{
            color: `${props.color}`,
            height: '30px',
            width: '150px',
            background: `${props.bg}`,
            outline: 'none',
            border: 'none',
            borderRadius: '1px',
            cursor: 'pointer'
        }}>
            <p style={{ fontSize: '.75rem' }}>{props.title}</p>
        </button>
    );
}
