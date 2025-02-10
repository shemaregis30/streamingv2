import React from 'react'

function MovieShowcase() {
  return (
    <div style={{
        padding: '10px 10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    }}>
      <h5>Up Next</h5>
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
        </div>
    )
}


function Movie(){
    return(
        <div style={{
            cursor: 'pointer'
        }}>
                <img 
                    style={{
                        height: '100px',
                        width: '200px',
                        objectFit: 'cover',
                        borderRadius: '10px'
                    }}
                    src='https://thumbnails.cbsig.net/_x/w1200/CBS_Production_Entertainment_VMS/2023/05/04/2202473539626/MIDR1_US_2023_Amazon_1920x1080_2538342_1920x1080.jpg'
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
                        width: '200px',
                        objectFit: 'cover',
                        borderRadius: '10px'
                    }}
                    src='https://thumbnails.cbsig.net/_x/w1200/CBS_Production_Entertainment_VMS/2023/05/04/2202473539626/MIDR1_US_2023_Amazon_1920x1080_2538342_1920x1080.jpg'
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