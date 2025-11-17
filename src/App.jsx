import React from 'react'
import DestinationCard from './components/DestinationCard'

const destinations = [
  {
    name: "Paris, France",
    region: "Europe",
    attraction: "Eiffel Tower",
    why: "I want to experience the art, cafes, and the romantic streets. The Eiffel Tower view at sunset feels iconic."
  },
  {
    name: "Kyoto, Japan",
    region: "Asia",
    attraction: "Historic Temples & Cherry Blossoms",
    why: "I'm drawn to the combination of traditional culture, tea houses, and seasonal beauty during sakura."
  },
  {
    name: "Reykjavík / Iceland",
    region: "Europe - Northern",
    attraction: "Northern Lights & Blue Lagoon",
    why: "To witness the Northern Lights and explore dramatic volcanic landscapes and hot springs."
  },
  {
    name: "Cape Town, South Africa",
    region: "Africa",
    attraction: "Table Mountain & Cape Point",
    why: "Incredible coastal scenery, wildlife, and a mix of cultures to explore."
  }
]

export default function App(){
  return (
    <div className="app">
      <header className="header">
        <h1>My Dream Destinations</h1>
        <p className="tagline">Exploring the world, one dream at a time</p>
      </header>

      <section className="about">
        <h2>About My Travel Dreams</h2>
        <p>I love discovering new cultures, foods, and landscapes that change how I see the world. Travel pushes me out of my comfort zone and teaches me perspective. Each place I visit becomes a story I carry forward.</p>
      </section>

      <section className="destinations">
        <h2>Destinations</h2>
        <div className="cards">
          {destinations.map((d, i) => (
            <DestinationCard key={i} destination={d} />
          ))}
        </div>
      </section>

      <section className="goals">
        <h2>Travel Goals</h2>
        <ul>
          <li>Visit all 7 continents</li>
          <li>Try local cuisine in at least 15 countries</li>
          <li>Learn basic phrases in 5 languages</li>
        </ul>
      </section>

      <footer className="footer">
        <p>Made with ❤️ — Update the README with your GitHub and deployment links before submission.</p>
      </footer>
    </div>
  )
}
