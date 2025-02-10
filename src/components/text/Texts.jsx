import React from 'react'

function BText(props) {
  return (
    <h3 style={{
        fontSize: '1.35rem'
      }}>{props.text}
    </h3>
  )
}

export const BigText = BText


function MText(props){
    return (
        <p style={{
            fontSize: '.85rem'
          }}>{props.text}
        </p>
    )
}
export const MediumText = MText
function SText(props){
    return (
        <p style={{
            fontSize: '.65rem'
          }}>{props.text}
        </p>
    )
}

export const SmallText = SText


