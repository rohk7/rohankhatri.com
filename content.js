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
        In the summer of 2025 I came up with the idea of Mentis AI — a wearable device that provides low-friction interaction with a personal AI assistant.
        I got the funds to work on it.
        I served as the sole project architect end-to-end: designed the PCB, wrote the 
        multicore firmware for parallel functionality, hand-soldered all components, built the AWS cloud backend, and a companion React Native mobile app.
        Currently exploring potential applications for the device, particularly in providing 
        aid to vision-impaired individuals.<br>Won a social entrepreneurship challenge for this project with a cash prize and got some media.

      `,
      keyDetail: `Achieved sub-2s end-to-end latency; the hardest engineering problem was 
      memory management on the ESP32’s tiny heap. The data-packets circular buffer couldn't be more than ~100KB.`,

      technical: `
        The user wears the device on their ear and presses a button to speak. The ESP32 records the audio and streams the UDP packets to my EC2 server, both in parallel (dual cores). The server 
        receives the bytes, sends them to the OpenAI Realtime API, then streams the response 
        back to the device over TCP, which plays it on a transducer functioning as a bone-
        conducting speaker. The device is rechargeable via USB-C.
        Check out <a href="https://github.com/rohankumarkhatri/Mentis-AI/tree/main" target="_blank" rel="noopener">the repo</a> for full details
      `,
      githubNote: true,
    },
    {
      id: "hexacopter",
      title: "UXO Detection Hexacopter",
      images: ["Hex_1.jpg", "Hex_2.jpg"],
      tags: ["Project Architect", "Work"],
      description: `
        I am the lead and architect for this project. It is a super long project it is basically a UXO detection Hexacopter drone for Ukrainian conflict zones for people to navigate safely. I have some undergraduate students working with me. My technical responsibilities for this are (basically everything):
      `,
      responsibilities: [
        "Stable autonomous flight (solving mechanical and software problems) — Pretty much done",
        "Custom GPR sensor operating from 6 ft altitude with 1 ft soil penetration depth - Work in progress",
        "Intuitive desktop software for the end user - Soon to start after GPR is done",
        "Custom signal processing software to interpret GPR returns - Hardest part, will start after some progress on the GPR Hardware",
      ],
    },
    {
      id: "flyover",
      title: "Flyover Tricopter Drone",
      images: ["Flyover.jpg"],
      tags: ["Project Architect", "Work"],
      description: `
        Model F22 flyover drone designed to fly over a stadium on campus for aerial   
        demonstrations. I inherited this project and am working on it solo.
        Responsible for full flight stabilization (a lot of mechanical challenges) and making a 3D-printed F-22 
        plastic airframe for the platform (a lot CADing in Solidworks).
      `,
    },
    {
      id: "rover",
      title: "Soccer Playing Rover",
      images: ["PCB.jpg", "rover1.jpg", "rover2.jpg", "rover3.jpg"],
      tags: ["Robotics Project Lab", "Work in progress"],
      description: `
        A fully autonomous rover that can collect correct colored ping pong balls as a kicker put them in the goal and protect the goal when in goalie mode. Figured out the whole architecture, made full mechnical assembly in Fusion 360 and PCB in KiCad.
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
         Point and #11 VCU upsets and the early exit of #1 seed Florida, outperforming public consensus (yay) 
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
    { title: "The Lord of the Rings",          cover: "bookcovers/lotr.jpg" },
    { title: "The Blind Watchmaker",            cover: "bookcovers/blindwatchmaker.jpg" },
    { title: "The Selfish Gene",                cover: "bookcovers/theselfishgene.jpg" },
    { title: "The Invention of Nature",         cover: "bookcovers/invention.jpg" },
    { title: "Surely You're Joking, Mr. Feynman!", cover: "bookcovers/feynman.jpg" },
    { title: "When Breath Becomes Air",         cover: "bookcovers/breathair.jpg" },
  ],

  contact: {
    email1: "rohkhatr@ttu.edu",
    email2: "rohankumarkhatri66@gmail.com",
    phone: "(806) 535-7664",
    github: "github.com/rohankumarkhatri",
    githubUrl: "https://github.com/rohankumarkhatri",
  },

  education: {
    school: "Texas Tech University (Honors College)",
    degree: "B.S. Electrical Engineering & Physics",
    gpa: "3.9/4.0",
    expected: "Expected Fall 2027",
  },

};