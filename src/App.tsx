import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Navbar } from './components/Navbar'
import React from "react";
import { Hero } from "./components/Hero";
import { FindYourDoctor } from "./components/FindYourDoctor";
import { WhyChooseHealthConnect } from "./components/WhyChooseHealthConnect";
import { PatientTestimonials } from "./components/PatientTestimonials";
import DoctorCard from './components/DoctorCard'
import PatientInfo from './components/PatientInfo'
import ConsultationType from './components/ConnsultationType'
import DateTime from './components/DateTime'
import { Confirmation } from './components/Confirmation'
import { AllHero } from './components/AllHero'


import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "./components/ui/alert"

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    consultationType: '',
    patientInfo: {}
  });

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateBookingData = (data: any) => {
    setBookingData({ ...bookingData, ...data });
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <DateTime onNext={nextStep} bookingData={bookingData} updateBookingData={updateBookingData} />;
      case 2:
        return <ConsultationType onNext={nextStep} onPrev={prevStep} bookingData={bookingData} updateBookingData={updateBookingData} />;
      case 3:
        return <PatientInfo onNext={nextStep} onPrev={prevStep} bookingData={bookingData} updateBookingData={updateBookingData} />;
      case 4:
        return <Confirmation onPrev={prevStep} bookingData={bookingData} />;
      default:
        return <DateTime onNext={nextStep} bookingData={bookingData} updateBookingData={updateBookingData} />;
    }
  };

  return (
    <div>
      <Navbar />
      <div>
        <AllHero />

        {/* {renderCurrentStep()} */}
      </div>
    </div>
  )
}

export default App
