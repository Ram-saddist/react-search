import React from 'react'
import DoctorCard from './DoctorCard'
function Home() {
    return (
        <div>
            <h1>All Doctors (Home page)</h1>
            <DoctorCard 
                name="sivaram" 
                specialization="cardio"
                gender="male"/>
            <DoctorCard 
                name="sita" 
                specialization="general physician"
                gender="female"/>
             <DoctorCard 
                name="gita" 
                specialization="Kidney"
                gender="female"/>
        </div>
    )
}

export default Home