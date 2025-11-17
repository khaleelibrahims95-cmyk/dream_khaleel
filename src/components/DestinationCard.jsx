import React from 'react'

export default function DestinationCard({ destination }) {
  return (
    <div className="card">
      <h3>{destination.name}</h3>
      <p><strong>Region:</strong> {destination.region}</p>
      <p><strong>Main attraction:</strong> {destination.attraction}</p>
      <p className="why">{destination.why}</p>
    </div>
  )
}
