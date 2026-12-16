import React from 'react'

function StatusBadge({status}) {

    const statusColors={
       Technical:'primary',
        Workshop:'primary',
        Published:'primary',
        Cultural:'warning',
        Pending:'warning',
        Sports:'success',
        Approved:'success',
        Cancelled:'danger',
        Seminar:"info"

    }


  return (
    <div>
      <span className={`badge bg-${statusColors[status]||'secondary'}`} >

        {status}  

        {/* It's a React prop. Props allow us to pass information from a parent component to a child component. */}

      </span>
    </div>
  )
}

export default StatusBadge
