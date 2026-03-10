import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  console.log(props)
  return (
    <div id='right' className='h-full flex shrink-0 rounded-4xl overflow-x-auto flex-nowrap gap-4 p-6 w-2/3 '>
      {props.user.map(function(elem,idx){
        return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro} color={elem.color}/>
      })}
    </div>
  )
}

export default RightContent
