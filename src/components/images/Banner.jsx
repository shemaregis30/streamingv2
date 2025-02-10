'use client'

import React from 'react'
import Slider from "react-slick";

function Banner() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
      };
  return (
    <div className="slider-container" style={{
        width: '100%',
        height: '80vh',
        overflow: 'hidden',
        display: 'flex',
        position: 'relative'
    }}>
        <div style={{
                height: '100%',
                width: '100%'
            }}>
                <img style={{
                width: '100%',
                height: '80vh',
                objectFit: 'cover'
            }} src="https://i.redd.it/tlqe8tw33q7a1.jpg"/>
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
                    }}>SONY animation</p>
                    <ActionBtn />
                    <ActionBtn />
                    <p style={{
                        width: '400px',
                        fontSize: '.65rem',
                        color: 'rgba(255, 255, 255, 0.86)'
                    }}>After gaining superpowers from a spider bite, Miles Morales protects the city as Spider-Man. Soon, he meets alternate versions of himself and gets embroiled in an epic battle to save the multiverse.</p>
            </div>
            </div>
    </div>
  )
}

export default Banner


function ActionBtn(){
    return (
        <button style={{
            color: 'black',
            height: '30px',
            width: '150px',
            background: 'white',
            outline: 'none',
            border: 'none',
            borderRadius: '1px',
            cursor: 'pointer'
        }}>
            {/* <Image /> */}
            <p style={{
                fontSize: '.75rem'
            }}>Start Watching</p>
        </button>
    )
}