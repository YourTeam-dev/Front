import React from "react";
import { Hero } from "./Hero";
import { FindYourDoctor } from "./FindYourDoctor";
import { WhyChooseHealthConnect } from "./WhyChooseHealthConnect";
import { PatientTestimonials } from "./PatientTestimonials";

export const AllHero = () => {
  return (
    <div>
      <Hero />
      <FindYourDoctor />
      <WhyChooseHealthConnect />
      <PatientTestimonials />
    </div>
  );
};
