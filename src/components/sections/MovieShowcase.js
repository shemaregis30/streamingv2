import React from 'react'
import Image from 'next/image'
function MovieShowcase(props) {
  return (
    <div style={{
        padding: '10px 10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    }}>
      <h5>{props.title}</h5>
      <MoviesSection />
    </div>
  )
}

export default MovieShowcase

function MoviesSection(){
    return (
        <div style={{
            display: 'flex',
            gap: '10px'
        }}>
            <Movie />
            <Movie />
            <Movie />
            <Movie />
            <Movie />
            <Movie />
            <Movie />
            <Movie />
            <Movie />
            <Movie />
            <Movie />
        </div>
    )
}


function Movie(){
    return(
        <div style={{
            cursor: 'pointer'
        }}>
                <Image
                    style={{
                        height: '150px',
                        width: '255px',
                        objectFit: 'cover',
                        borderRadius: '10px'
                    }}
                    width={255}
                    height={150}
                    src={"/movies/vikings-small-banner.jpg"}
                    alt='Image'
                />
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                }}>
                    <h3>1</h3>
                    <div>
                        <p style={{
                            fontSize: '.65rem'
                        }}>Mission Impossible: Dead Reckoning</p>
                        <p style={{
                            fontSize: '.45rem'
                        }}>2023. Action</p>
                    </div>
                </div>
            </div>
    )
}
export function MovieShowcaseTall() {
    return (
      <div style={{
          padding: '10px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
      }}>
        <h5>Featured</h5>
        <MoviesSectionTall />
      </div>
    )
  }


  function MoviesSectionTall(){
    return (
        <div style={{
            display: 'flex',
            gap: '10px'
        }}>
            <MovieTall />
            <MovieTall />
            <MovieTall />
            <MovieTall />
            <MovieTall />
            <MovieTall />
        </div>
    )
}


function MovieTall(){
    return(
        <div style={{
            cursor: 'pointer'
        }}>
                <img 
                    style={{
                        height: '80vh',
                        width: '500px',
                        objectFit: 'cover',
                        borderRadius: '10px'
                    }}
                    src='https://m.media-amazon.com/images/M/MV5BMjYyNWIxZjItNzdkMC00Zjc5LWFiZDAtMzRiYmJiZDZmNTZkXkEyXkFqcGc@._V1_.jpg'
                />
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                }}>
                    <h3>1</h3>
                    <div>
                        <p style={{
                            fontSize: '.65rem'
                        }}>Mission Impossible: Dead Reckoning</p>
                        <p style={{
                            fontSize: '.45rem'
                        }}>2023. Action</p>
                    </div>
                </div>
            </div>
    )
}