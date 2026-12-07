const SITE_CONTENT = {

  name: "Rohan Khatri",

  about: `
    I am Rohan and I am a junior Electrical Engineering and Physics student at Texas 
    Tech University. I like to build and understand how things work.
    A day in my life mainly involves working on my projects, reading, and doing 
    a lot of homework. Below are some of my major projects
  `,

  projects: [
    {
      id: "mentis",
      title: "Mentis AI",
      images: ["Mentis3.jpg", "Mentis2.jpg", "Mentis.jpg"],
      tags: ["Passion Project"],
      description: `
        Above is the proof of concept I built, in summer 2025, of a wearable AI assistant device to be used as visual aid for the blind.
        I served as the sole project architect: designed the PCB, wrote the 
        multicore firmware for parallel functionality, built the AWS cloud backend, and a companion React Native mobile app.
        
        <br>Got some media coverage and $4,000 from <a href="https://en.wikipedia.org/wiki/Richard_L._Clemmer" target="_blank" rel="noopener">Richard L. Clemmer</a>, former CEO of NXP.

      `,
      keyDetail: `Achieved sub-2s end-to-end latency; the hardest engineering problem was 
      memory management on the ESP32’s tiny heap. The data-packets circular buffer couldn't be more than ~100KB.`,

      technical: `
        The user wears the device on their ear and presses a button to speak. The ESP32 records the audio and streams the UDP packets to my EC2 server, both in parallel (dual cores). The server 
        receives the bytes, sends them to the OpenAI Realtime API, then streams the response 
        back to the device over TCP, which plays it on a transducer functioning as a bone-
        conducting speaker. The device is rechargeable via USB-C.
        Check out <a href="https://github.com/rohk7/Mentis-AI/tree/main" target="_blank" rel="noopener">the repo</a> for full details
      `,
      githubNote: true,
    },
    {
      id: "rover",
      title: "Soccer Playing Rover",
      images: ["PCB.jpg", "PCB2.jpg", "rover1.png", "rover2.png", "rover3.png"],
      tags: ["Robotics Project Lab", "Fusion 360", "KiCad"],
      description: `
        A fully autonomous rover that can collect correct colored ping pong balls as a kicker put them in the goal and protect the goal when in goalie mode. Designed the whole architecture, made the mechnical assembly in Fusion 360 and a beautiful motor driver PCB (flawless in first attempt) in KiCad.
       `,
    },
    {
      id: "mars-solar",
      title: "Simulated Mars Solar Research",
      images: [],
      tags: ["Research Lead", "Hardware"],
      description: `
        Primary authoring a 3-student research team to test if standard off-the-shelf solar panels can work on Mars, or if future colonization missions will need special solar panels i.e. remaking existing supply chain. Methodology is to tune a halogen lamp light spectrum (clever filtering in different regions) to match the solar spectrum on Mars and Earth (and also changing the intensity of course) and see measure the efficency of solar panels. And then will simulate the temprature conditions.This allows us to isolate every variable and see how it affects the solar panel efficency. I designed the whole experiment.
      `,
    },
    {
      id: "flyover",
      title: "Flyover Tricopter Drone",
      images: ["Flyover.jpg", "Flyover1.png"],
      tags: ["Failed Project", "SolidWorks"],
      description: `
        Model F22 flyover drone designed to fly indoors in a basketball stadium for aerial demonstrations. Project was handed to me first. I did a lot of CAD in SolidWorks and prototyping. Project was then handed off to another lab memeber.
      `,
    },
    {
      id: "FPGA-audio-analyzer",
      title: "Realtime Audio Analyzer",
      images: [],
      tags: ["FPGA", "Hardware"],
      description: `
        A custom audio analyzer built on an FPGA, designed to process and analyze audio signals in real-time. Audio comes in through the microphone, FPGA computes the FFT (realtime and fast because.. you know.. its an FPGA) then switches on the FPGA Basys 3 board are used to suppress different parts of the FFT output e.g. increase treble, suppress bass, etc and then the ifft of the resulting signal is computed and the output signal comes out through the pins which connects to a DAC aux module which connects to a big speaker. It worked perfectly, all of it.
      `,
    },
    {
      id: "height",
      title: "Gravity-Based Height Measurement Device",
      images: [],
      tags: ["High School Passion Project"],
      description: `
        Inspired by a physics problem — that you can determine height from time of free fall — 
        I built a 7-foot electromechanical wooden contraption to measure a person's height.
        The user stands on a platform, pulls a lever that releases a small wooden block. 
        An Arduino counts time until the block cuts a laser-photodiode mesh, then uses 
        equations of motion to calculate the height and display it on an LCD.
        It didn't work perfectly, but it was fun to build. I later built a simpler version 
        using sonar sensors that worked fantastically, basically a battery-powered height scale.
      `,
    },
   
  ],

  softwareProjects: {
    note: "",
    items: [
      {
        title: "March Madness Bracket Prediciton",
        // tags: ["Class project"],
        // images: ["old/TSicon.png","old/TS1.png","old/TS2.png","old/TS3.png","old/TS4.png","old/TS5.png"],
        description: `
         Built a logistic regression model trained on 23 years of basketball efficiency data; ran 10,000 Monte Carlo simulations per
         matchup to generate win probability distributions – 73% of the bracket predicted accurately; correctly forecasted #12 High 
         Point and #11 VCU upsets and the early exit of #1 seed Florida, outperforming public consensus
        `,
      },   
      {
        title: "Tech Schedule",
        tags: ["Freshman Year"],
        images: ["old/TSicon.png","old/TS1.png","old/TS2.png","old/TS3.png","old/TS4.png","old/TS5.png"],
        description: `
          A mobile app for Texas Tech University allowing students and instructors to view 
          their active daily schedules. Instructors can remotely edit schedules and changes 
          reflect instantly on students' apps.
          I scraped all course data and faculty emails into a Firebase Realtime Database 
          with hashed lookups for fast retrieval. Built the mobile app in Expo React Native 
          with Firebase Authentication.
        `,
      },
      {
        title: "Stompy Square",
        tags: ["High School"],

        images: ["old/SS_icon.png","old/SS_FeatureGraphic.png","old/SS_1.png","old/SS_2.png"],
        description: "A mobile game made in Unity Game Engine.",
      },
      {
        title: "Thrust Up!",
        tags: ["High School"],
        images: ["old/THU_icon.png","old/THU_feature.png","old/THU1.png","old/THU2.png","old/THU3.png","old/THU4.png","old/THU5.png","old/THU6.png","old/THU7.png"],
        description: "A mobile game made in Godot Engine.",
      },
      {
        title: "Torque",
        tags: ["High School"],
        images: ["old/feature%20graphic.png","old/1.png","old/2.png","old/3.png","old/4.png","old/5.png"],
        description: "A mobile game made in Godot Engine.",
      },
    ],
    footer: "Not actively maintaining any of these — not available on app or play stores.",
  },

  books: [
    { title: "The Blind Watchmaker",            cover: "bookcovers/blindwatchmaker.jpg" },
    { title: "The Selfish Gene",                cover: "bookcovers/theselfishgene.jpg" },
    { title: "Surely You're Joking, Mr. Feynman!", cover: "bookcovers/feynman.jpg" },
    { title: "The Lord of the Rings",          cover: "bookcovers/lotr.jpg" },
    { title: "The Invention of Nature",         cover: "bookcovers/invention.jpg" },
    { title: "When Breath Becomes Air",         cover: "bookcovers/breathair.jpg" },
  ],

  contact: {
    email1: "rohkhatr@ttu.edu",
    email2: "r71kha@gmail.com",
    phone: "(806) 535-7664",
    github: "github.com/rohk7",
    githubUrl: "https://github.com/rohk7",
  },

  education: {
    school: "Texas Tech University",
    degree: "B.S. Electrical Engineering & Physics",
    gpa: "3.9/4.0",
    expected: "Expected Fall 2027",
  },

};