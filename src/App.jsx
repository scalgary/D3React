import { useState } from 'react'

import './App.css'
import { CountryCard, RectangleCard } from "./CardStudents";
// // `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
import * as d3 from "d3";
import Barplot_D3 from "./Barplot_D3";
import Barplot_D32 from './Barplot_D32';
import Barplot_D33 from './Barplot_D33';
import { testData } from './data/testData';
import "./theme.css"
function App() {
const newtestData = [
  { newcountry: "USA", newstudents: 68 },
  { newcountry: "France", newstudents: 21 },
  { newcountry: "Germany", newstudents: 20 },
  { newcountry: "Spain", newstudents: 10 },
  { newcountry: "Brazil", newstudents: 4 },
];

const data = [
  { country: "United States", students: 68 },
  { country: "France", students: 21 },
  { country: "United Kingdom", students: 21 },
  { country: "Germany", students: 20 },
  { country: "Switzerland", students: 13 },
  { country: "Spain", students: 10 },
  { country: "Netherlands", students: 9 },
  { country: "India", students: 9 },
  { country: "Singapore", students: 8 },
  { country: "Ireland", students: 8 },
  { country: "Sweden", students: 7 },
  { country: "Australia", students: 7 },
  { country: "Canada", students: 6 },
  { country: "Finland", students: 5 },
  { country: "Mexico", students: 4 },
  { country: "Brazil", students: 4 },
  { country: "Saudi Arabia", students: 3 },
  { country: "Romania", students: 3 },
  { country: "Philippines", students: 3 },
  { country: "New Zealand", students: 3 },
];


// build scale once, from the data
const xScale = d3.scaleLinear()
  .domain([0, d3.max(data, (d) => d.students)])  // 0 → max value
  .range([0, 300]);                               // 0 → 300px (max bar length)
  return (
    <>

        <div id="header">
Students Explorer
        </div>

 {/* <div style={{ gap: 16, padding: 20 }}>

  {data.map((p) => (
  <div key={p.country}>
    {p.country}
    {p.students}
  </div>
))}




</div> */}

{/* <div style={{ display: "flex", flexDirection: "column", gap: 2, padding: 50 }}>
  {data.map((p) => (
    <div key={p.country} style={{ display: "flex", gap: 12 }}>
      <CountryCard word={p.country} />
      <RectangleCard xvalue={xScale(p.students)} value={p.students} />
    </div>
  ))}
</div> */}
{/* <Barplot_D3 data={data} /> */}

    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      <div>
        <h3>Before</h3>
        <Barplot_D32 data={data} width={400} />
      </div>
      <div className='theme-blue'>
        <h3>After</h3>
        <Barplot_D33 data={data}  width={400} labelKey="country" valueKey="students" />
      </div>

          <div className='theme-dark'>
        <h3>After</h3>
        <Barplot_D33 data={data}  width={400} labelKey="country" valueKey="students" />
      </div>
    </div>



    </>
  )
}



export default App
