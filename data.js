// All site content lives here. Edit this file to update text, images, and links.
const IMG = (n) => `assets/img/image${n}.jpg`;

window.PROFILE = {
  name: "Ian Wong",
  role: "4th Year B.S. Mechanical Engineering",
  headline: ["Ian Wong"],
  tagline: "Design engineer for full-stack hardware",
  heroImages: ["assets/img/workbench.jpg", "assets/img/image59.jpg", "assets/img/image47.jpg"],
  school: "Georgia Institute of Technology",
  degree: "Bachelor of Science in Mechanical Engineering",
  grad: "Expected Graduation May 2028",
  mission:
    "I like building robots and machines from start to finish while owning the whole hardware stack, from mechanical and electronics design to controls and firmware. I enjoy using first principles and analysis to drive a design, then getting real hardware in hand to test it. I'm always starting new projects and honing new skills along the way. More than anything, I want to understand how the world around me is designed and built, and to build some of it myself.",
  aboutPhoto: "assets/img/about-me.jpg",
  interests: {
    "Engineering": ["Mechanical Design", "Electronics Design", "Controls", "Manufacturing, Testing, & Validation"],
    "Industry": ["Dynamic Robotics", "Space", "Product Design", "Equipment and Devices"],
    "Focus Areas": ["Actuators & Motor Control", "Power Electronics & Embedded Systems", "Structural & Mechanism Design", "Control Systems", "Manufacturing & Automation", "Systems Design & Integration"],
  },
  skills: {
    "CAD & Software": ["SolidWorks", "Siemens NX", "3DX CATIA", "Altium Designer", "KiCAD", "LTSpice", "MATLAB/Simulink"],
    "Mechanical": ["Structural & Fatigue Analysis", "FEA", "Thermal Design & Analysis", "Fixture Design", "Sheet Metal Design", "GD&T", "Statistical Tolerance Analysis", "DFM/DFA"],
    "Hardware": ["PCB Design", "Power Electronics", "Analog Circuit Design", "BLDC/PMSM", "Sensors & Load Cells", "Wire Harness Design"],
    "Embedded & Programming": ["Embedded C", "Arduino C++", "FreeRTOS", "UART/SPI/I2C/CAN", "ESP32", "Python"],
    "Controls": ["PID Tuning", "Field-Oriented Control", "Loop Shaping", "Frequency Compensation"],
    "Lab & Test": ["Dynamometers", "Instron", "Structural & Fatigue Test Design", "PCBA Debug"],
  },
  contact: {
    heading: "Inquiries",
    blurb: "Want to discuss technicals, projects, or roles? Feel free to reach out!",
    email: "iwong35@gatech.edu",
    linkedin: "https://linkedin.com/in/ihwong",
    linkedinLabel: "linkedin.com/in/ihwong",
    github: "https://github.com/iwong29",
    githubLabel: "github.com/iwong29",
  },
};

// Shown in the Resume section. `img` is optional: put a picture in assets/img/roles/ and add its path.
window.EXPERIENCE = [
  { company: "SpaceX", role: "Starlink Solar Production R&D Intern", place: "Redmond, WA", date: "Summer '26", img: "assets/img/role-spacex.jpg",
    credit: { by: "Official SpaceX Photos", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Starlink_Mission_(47926144123).jpg" },
    text: "Built a high-power laser welding development enclosure and developed a proof-of-concept process for welding wire to copper sheet, from fixturing through a validated weld spec." },
  { company: "Apptronik", role: "Hardware Design Intern", place: "Austin, TX", date: "Summer '25", img: "assets/img/role-apptronik.jpg",
    credit: { by: "Apptronik", license: "press photo of Apollo" },
    text: "Started the structural design of the next-gen Apollo foot, scaled an actuator dynamometer across actuator variants, and built a harness fatigue testbed for accelerated lifecycle testing." },
  { company: "Tesla", role: "Optimus Manufacturing Intern", place: "Palo Alto, CA", date: "Fall '24", img: "assets/img/role-optimus.jpg",
    credit: { by: "Tesla", license: "Optimus Gen 2 reveal, 2023", url: "https://electrek.co/2023/12/13/tesla-unveils-optimus-gen-2-next-generation-humanoid-robot/" },
    text: "Designed the end-of-line repair space for Optimus, including a welded steel gantry, and ran testing and root cause analysis for a joint design feasibility study." },
  { company: "Tesla", role: "Electronics Failure Analysis Intern", place: "Fremont, CA", date: "Summer '24", img: "assets/img/role-tesla-fa.jpg",
    credit: { by: "Sikander Iqbal", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Tesla_UBQ01B0_FSD_Chip_-_20240121_(cropped).jpg" },
    text: "Performed failure analysis on car computers and built a hardware-in-the-loop tester with remote test automation and firmware log parsing." },
];

// Smaller cards under the main experience list.
window.EXPERIENCE_EXTRA = [
  { title: "Theta Composites", sub: "Technical Intern · Sterling, VA", date: "Summer '22 – Summer '23 · Fall '26", items: [
    "Manufactured wings and tails for a 40 lb. rocket-launched fixed-wing UAV.",
    "Built and assembled the carbon fiber H-frame of a large hexacopter for agricultural automation.",
    "Streamlined the production workflow for a custom fiberglass case so the intern team could build them on a regular schedule.",
    "Prototyped electromechanical rigs to pressure test seals for a crude oil tank robot.",
  ]},
  { title: "Undergraduate Research", sub: "Georgia Tech", date: "Fall '23 – Spring '25", items: [
    "LIDAR Lab: led hardware consolidation for a sensor-rich Cassie robot foot, including breakout boards, sealed enclosures and a soft tactile sensor.",
    "Advanced Manufacturing Pilot Facility: evaluated a heavily loaded gantry for dual-sided incremental forming and built jigs for a magnetic CT device.",
  ]},
];

// Tags describe the kind of work. Where it happened (lab, team, personal) lives in each project's header.
window.FILTERS = ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration", "Prototyping & Fabrication", "Manufacturing", "Testing & Validation"];

// Story building blocks for project pages. Write a project as a list of these, in reading order.
const H = (text) => ({ t: "h", text });                         // section heading
const P = (text) => ({ t: "p", text });                         // paragraph
const L = (items) => ({ t: "list", items });                    // bullet list
const I = (n, caption) => ({ t: "img", items: [{ src: typeof n === "number" ? IMG(n) : n, caption }] });   // one image
const I2 = (a, b) => ({ t: "img", items: [a, b].map(([n, caption]) => ({ src: typeof n === "number" ? IMG(n) : n, caption })) }); // two side by side
const YT = (id, caption) => ({ t: "yt", id, caption });         // YouTube video
const LK = (label, href) => ({ t: "link", label, href });     // button link, e.g. "#/wip/spotify-controller" or "#/project/<slug>"
const V = (src, poster, caption) => ({ t: "video", src, poster, caption }); // local video

window.PROJECTS = [
  {
    // A folder of small AI-assisted tools and experiments. Add each one as an H + P (+ optional L/I) group below.
    slug: "ai-tools",
    draft: true, // hidden from the public Beta Portfolio until it's ready
    title: "AI Tools & Workflows",
    org: "Personal project",
    date: "2026",
    status: "In progress",
    tags: ["Embedded & Software"],
    cover: "assets/img/ai-tools.svg",
    // Each tool is a small, non-clickable card on the project page. image is optional (a placeholder shows without one).
    tools: [
      {
        title: "DC-Link Generator",
        date: "2026",
        status: "In progress",
        image: null,
        text: "A Python web tool that designs DC-link capacitor banks for compact PMSM motor controllers. It derates about 35,000 in-stock JLCPCB/LCSC capacitors for DC bias, temperature, ripple and lifetime, sizes real board area from KiCad footprints, and ranks orderable banks by cost, area and height, with a JLC-ready BOM export.",
        tags: ["Python", "Streamlit", "SQLite", "KiCad"],
        links: [],
      },
      {
        title: "Spotify Controller",
        date: "2026",
        status: "In progress",
        image: null,
        text: "A one-tap Spotify rewind/skip for the car. Having Claude drive KiCad for layout and routing was a disaster, so I did the board myself. But Claude generated the touch enclosure CAD with some prompting and revision, and can slice and send it straight to the printer. A useful lesson in where AI helps and where it doesn't.",
        tags: ["Electronics", "Embedded"],
        links: [{ label: "GitHub", url: "https://github.com/IWong29/spotify-controller" }],
      },
    ],
    summary:
      "A running collection of small tools, scripts and experiments I build with Claude to speed up my hardware engineering: automating tedious design steps, generating starting points, and testing how far AI can take an idea.",
    story: [
      P("Most of my work is hardware, but a lot of the time in a hardware project goes into the tedious stuff around it: sizing components, writing boilerplate firmware, and repeating the same calculations for every new design. I use Claude to build small tools that take that work off my plate, so I can spend more time on the parts that need engineering judgment."),
      P("These aren't big software projects. Each one is a quick, targeted fix for a problem I actually ran into, and together they show how I use AI to work faster and learn new areas. Some are tools I still use, and some are experiments to see where AI helps and where it falls short."),
    ],
  },
  {
    slug: "battery-testbench-v2",
    title: "Battery Characterization Testbench V2",
    org: "Personal project",
    date: "2026",
    status: "In progress",
    tags: ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration", "Manufacturing", "Testing & Validation"],
    cover: "assets/img/pcb-board-3d.jpg",
    summary:
      "A custom electronic load for characterizing battery packs from 1S to 12S: constant current, constant power, constant resistance and external-load modes, bidirectional current sensing, hardware overcurrent protection and Ethernet logging. Designed and reviewed, not yet fabricated.",
    story: [
      P("V1 told me what a real battery tester needs, so V2 is me building one properly: an electronic load for packs from 1S to 12S. It runs constant current (which you need for an accurate Peukert exponent), constant power, constant resistance, and an external-load mode, and it reads current in both directions so regen counts too. It's sized for 12S (50.4 V), 25 A and 300 W. It's been over 500 hours of design work so far, and it hasn't been fabricated yet, so everything here is design and review, not measured results."),
      I("assets/img/tb2-render.jpg", "The four-layer board, rendered in KiCad."),
      I("assets/img/tb2-cad-assembly.jpg", "The full assembly in SolidWorks: the board, the liquid-cooler block over the FET spreader, and the fan-cooled master switch heatsink."),

      H("The power stage"),
      P("The load is linear: a MOSFET held in its saturation region acts as a controlled current sink. I picked a planar MOSFET over a modern trench part on purpose. Trench parts are built for fast switching and low on-resistance, with high cell density and high gain, which makes them prone to hot spots and thermal runaway when they sit in linear operation (the Spirito effect). A planar part's lower cell density keeps it more stable there."),
      P("One FET can't take the whole load, so there are four TO-247 FETs in parallel. That creates its own problem: threshold voltage varies by a volt or more between parts and drops as they heat up, so with a shared gate drive one FET hogs the current, gets hotter, and hogs even more. So each FET gets its own low-side shunt and op-amp loop (the inner loop), and a main 2 mΩ Kelvin shunt into an INA240 bidirectional amp forms the outer loop for calibration."),
      I("assets/img/tb2-blocks.jpg", "Floorplan of the board's functional blocks."),

      H("Making the loop stable"),
      P("I modeled the loop in the frequency domain from the datasheets: the op-amp's open-loop gain, the FET's transconductance, the pole from the gate resistor and input capacitance, and the current sense amp's bandwidth. Transconductance grows with the square root of drain current, so full current is the worst case."),
      P("Uncompensated, it had negative phase margin. A single dominant pole couldn't fix it, so I used a Type II compensator in the op-amp feedback: basically an analog PI controller with a high-frequency pole to roll off noise. The first tuning gave about 66° of phase margin but crossed over above 400 kHz, right where my model of the sense amp stops being trustworthy, so I retuned for about 200 kHz. Twice the settling time, which the load can easily afford, for a loop I can actually predict."),
      I2(["assets/img/tb2-type2.jpg", "One sink's control loop with its Type II compensation network."], ["assets/img/tb2-bode.jpg", "Bode plot of the compensated loop."]),

      H("Protection, the hard part"),
      P("Hard overcurrent protection runs entirely in hardware: the STM32's internal comparators take DAC thresholds and trip TIM8's break input, which forces the master switch off with no firmware involved. Soft OCP uses the ADC analog watchdog, and a window comparator covers both positive and negative current. Soft trip is 30 A, hard trip is 35 A, all behind a 40 A fuse, with relay latches and a TVS rounding it out."),
      P("The master switch started as back-to-back PMOS with a Zener gate clamp and an NMOS level shift. In October I replaced it with a TI LM74502 driving back-to-back NMOS, with soft-start to limit inrush."),

      H("Getting the heat out"),
      P("The FETs mount on a custom Al6061 spreader (52.5 × 45 × 6 mm) cooled by a 360 mm AIO liquid cooler, held down with M3 screws and Belleville washers, on M4 standoffs 16 mm off the board. Junction-to-case 0.45, pad 0.4, spreader 0.022 and cooler 0.081 °C/W puts the junctions around 122 °C worst case at 25 A."),
      I2(["assets/img/tb2-cad-thermal.jpg", "The thermomechanical stack: four TO-247 FETs clamped to the spreader on the cooler block."], ["assets/img/tb2-thermal-network.jpg", "The thermal resistance network I solved for the four FETs."]),
      I("assets/img/tb2-spreader-fea.jpg", "SolidWorks thermal study of the spreader carrying 300 W, checked with a second mesh-convergence study."),
      P("The master switch needs 3.08 °C/W or better, which a passive heatsink can't do, so it gets a PWM fan blowing through fin channels at about 4.5 m/s. I modeled the whole thing in SolidWorks Flow Simulation."),
      I("assets/img/tb2-switch-flowsim.jpg", "The first-pass Flow Simulation: the master switch heatsink at 30 W with only natural convection and radiation runs far too hot, which is why it gets a fan."),

      H("Build log"),
      P("Around June the thermal stack was settled and the CubeMX pin map was done: QSPI flash, dual ADCs sampling voltage and current simultaneously with DMA ping-pong buffers, the DAC setpoint, timers and the OCP comparators. The STM32G474 also talks to a W5500 for Ethernet, and a Raspberry Pi host logs at 10 Hz with 1 kHz bursts to flash."),
      P("In October a review of my controls writeup caught a real bug: the DAC fed the op-amps with no attenuation, so any offset would have saturated all four sinks. A divider fixed it. The same review found an op-amp grounding mistake in the current sink. Grounding overall is a star ground, with power ground tied to the ground plane through a single 0 Ω link at the shunt."),
      P("On Oct 13 I added a 470 µF electrolytic at the input. When hard OCP trips, the inductance of the battery leads kicks back, and simulation showed 85–109 V without it versus about 3 V with it (V = I√(L/C)). Its ESR also damps the ring when a pack gets plugged in. There's no single input capacitance that suits every pack and lead length, so that gets chosen per test setup."),
      P("Oct 15–17: adopted the LM74502, rebuilt the BOM around LCSC stock, relaid it out and ran KiPIDA. By Oct 30 layout was done, a friend reviewed it, and I redid the loop shaping."),
      P("In November I wrote the OCP state machine on a Nucleo, my first STM32 firmware: idle, test, latched fault. In external-load mode a soft trip auto-retries after 5 s, but a second trip within 5 minutes latches. Honestly, the hard part was the state machine logic, not the compensator math."),
      P("It's ready to order now. Fab and bring-up are next."),
    ],
  },
  {
    slug: "rotary-inverted-pendulum",
    title: "Rotary Inverted Pendulum",
    org: "Personal project",
    date: "2025 – 2026",
    status: "In progress",
    tags: ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration"],
    cover: "assets/img/pend-cad-section.jpg",
    summary:
      "An inverted pendulum balanced on a rotating arm, driven by a rewound drone motor and my own FOC motor controller. Motor rewound and running; controller v2 in design.",
    story: [
      P("A Furuta pendulum balances a free-swinging arm upright by spinning the base it hangs from. It's a classic unstable plant, so I'm designing it model-first in Simscape and tuning from there. The design is heavily inspired by Ben Katz's pendulum: the motor is a rewound drone motor, following his motor rewind, and the controller is my own board."),
      I("assets/img/pend-ctrl-render.jpg", "Controller v1, rendered in KiCad."),

      H("Mechanical design"),
      P("The assembly is fully machined, with proper bearing fits and pins. The CAD comes first because everything downstream builds on it: it gets exported as a URDF and imported straight into the simulation."),
      I("assets/img/pend-cad-iso.jpg", "The full assembly in SolidWorks."),
      I2(["assets/img/pend-cad-subsections.jpg", "The subsections, exploded."], ["assets/img/pend-cad-top-exploded.jpg", "The top subsection, exploded."]),
      I2(["assets/img/pend-cad-middle-exploded.jpg", "The middle subsection, exploded."], ["assets/img/pend-cad-section.jpg", "Section view of the full assembly."]),

      H("Simulation"),
      P("The Simscape Multibody model is built from the URDF, so the links carry the real geometry and mass properties, with a motor model driving the arm. It doesn't work yet. Still in progress: an energy-based swing-up term, and cascaded PID loops for the arm's velocity and position and the motor's torque."),
      P("Oct 29: found a bug in the URDF/Simscape model: two joints were both named \"top\". Small thing, but it would have quietly broken the model."),
      I("assets/img/pend-simscape.jpg", "The in-progress Simscape model: the multibody pendulum (top), the motor model, the swing-up energy term (left) and the cascaded PID loops (bottom)."),

      H("Electronics design and rewind"),
      P("I rewound the motor for 24 V operation before the sim was working. Pulling mass properties from the URDF, the torque I need came out to about 0.02–0.04 N·m, roughly 5× below the 0.1 N·m placeholder I'd been designing around. Oct 28: I unwound the stock Flycat 5010 (12N14P, 750 Kv, wye, 28 AWG) and rewound it with 24 AWG, which predicts about 1,900 Kv. Winding is dLRK, AabBCcaABbcC."),
      P("The rewind didn't go smoothly. The enamel wouldn't solder, it just charred black, so I had to strip it mechanically. Then my multimeter died mid-build, so I checked the winding by how it felt spinning by hand. By the end of November the stator was rewound, tested and running."),
      P("The rewound motor sets the electronics. Controller v1 is a six-layer board around an STM32G473, with a DRV8305 gate driver running CSD18532Q5B FETs on a 12–24 V bus, a 5 mΩ shunt on each phase, an INA238 on the bus, a quadrature encoder input, and USB-C through an FT231X for programming and logging."),
      I("assets/img/pend-schematic.jpg", "Controller v1 schematic architecture: gate driver and control, MCU, three half-bridges, two INA238 power monitors, power rails, connectors and USB-UART."),
      I2(["assets/img/pend-ctrl-top.jpg", "Top view: the three phase outputs (A, B, C) across the top."], ["assets/img/pend-ctrl-layers.jpg", "All copper layers of the v1 layout."]),
      P("v2 moves to an STM32G431, keeps the DRV8305, drops CAN, goes four-layer with all parts on top, and adds thermal vias and heatsink holes under the FETs, with parts picked around LCSC stock. Until it's built, the motor can run on a Flipsky or ODrive."),
      P("Next, the rewound motor goes on my small motor dyno as its temporary test motor, so I can characterize it after the rewind before tuning the controller around it."),
      LK("Small Motor Dynamometer", "#/project/small-motor-dyno"),

      H("Fabrication"),
      P("I drew minimal GD&T drawings for a JLCCNC quote, it came back at about $250, and I decided to machine the parts myself."),
      P("Where it stands: motor rewound and running, controller v2 in design, machining still to do, no balance yet."),
    ],
  },
  {
    slug: "small-motor-dyno",
    title: "Small Motor Dynamometer",
    org: "Personal project",
    date: "2026",
    status: "In progress",
    tags: ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration", "Testing & Validation"],
    cover: "assets/img/dyno-bringup.jpg",
    summary:
      "A bench dyno for small BLDC motors built around a 1 N·m Kyowa torque sensor, with a hand-wound surplus absorber under FOC on an ESP32 and my own torque readout front end.",
    story: [
      P("Datasheets for small brushless motors rarely tell you how they actually perform, so I'm building a dyno to measure it. It's built around a 1 N·m Kyowa TP-10KCE torque sensor. (There's also a big dyno with a 30 N·m sensor for larger motors, but that one's paused.)"),
      I("assets/img/dyno-cad-v2.jpg", "Current CAD of the dyno bench, with the absorber actuator assembly (top left)."),

      H("A readout for the torque sensor"),
      P("Nov 3: the Kyowa has no built-in readout, so the first job was building one. It's a ratiometric bridge measurement on an ADS1220, with remote sense run over Ethernet twisted pairs, one function per pair. A differential RC filter (1 kΩ + 15 nF) keeps pickup from the motor driver from aliasing into the ADC."),

      H("The absorber"),
      P("The absorber is a surplus BEI Kimco frameless BLDC with no datasheet. I hand-wound it 12N14P, dLRK, series, star terminated. The 5 mm-bore bearings turned out to be a hand-push transition fit, so no heating needed."),
      I("assets/img/dyno-absorber-cad.jpg", "The absorber actuator assembly in CAD, with its encoder backshell."),
      P("To fix it up and package it, I prototyped a printed bearing puller for pressing the bearing on and off the shaft."),
      I2(["assets/img/dyno-bei-motor.jpg", "The surplus BEI Kimco frameless rotor/stator set (0413-002Z / 0313-003) from eBay."], ["assets/img/dyno-bearing-puller.jpg", "The 3D-printed bearing puller I prototyped for it."]),
      I2(["assets/img/dyno-absorber.jpg", "The absorber actuator, which loads the motor under test."], ["assets/img/dyno-bench.jpg", "The bench setup at home."]),
      P("Nov 7–17 was wiring: a signal-integrity plan, the bearing fit and the stator winding. Loose Dupont pins kept causing trouble, so I bought proper connectors, a Tajimi 7-pin for the Kyowa and JST-SH for the encoder."),
      P("Nov 23: I picked an ESP32 to drive the absorber, on a SimpleFOC shield clone. It turned out to use IR2104 drivers with discrete FETs, not the L6234 I expected, so I moved its jumper to 3.3 V logic. I wrote the firmware in PlatformIO with SimpleFOC, with an AS5048A SPI encoder on a 24 V supply. Regen goes into a passive bus clamp: a zener-triggered logic-level NMOS, through-hole so it fits the breadboard."),
      P("Dec 9: encoder and driver working, pole pairs confirmed as 7. The absorber spins under FOC and the torque chain is wired."),
      I("assets/img/dyno-bringup.jpg", "Bring-up: the motor under test, inline torque sensor and absorber, wired up on a breadboard."),

      H("What's not working yet"),
      P("The big one: breadboard wiring is just unreliable."),
      P("That's why, on Dec 10, I set the architecture for a v2 board: an STM32G4 comms and power master with USB-C, 24 V / 40 A distribution with voltage and current measured on each controller branch, two each of CAN, UART, I2C, SPI, PWM, PPM, DShot, hall and ABZ, 12 thermistor channels plus one on each shunt, and a port for the ADS1220 and Kyowa. The motor controllers stay off the board."),
      P("For now, the motor under test is the Flycat 5010 I rewound for my rotary inverted pendulum. Characterizing it here after the rewind tells me what I'm actually working with when I tune the pendulum controller."),
      LK("Rotary Inverted Pendulum", "#/project/rotary-inverted-pendulum"),
      P("Next: turning ADS1220 readings into torque, the firmware architecture, and the first motor tests. No characterization data yet."),
    ],
  },
  {
    slug: "battery-testbench-v1",
    title: "Battery Characterization Testbench V1",
    org: "Personal project",
    date: "2025",
    status: "Completed",
    tags: ["Electronics", "Testing & Validation"],
    cover: "assets/img/tb1-sla-batteries.jpg",
    summary:
      "Rescuing sealed lead-acid batteries from the dumpster, recovery-charging them, and building a simple discharge rig to find out how much capacity they really had left.",
    story: [
      P("This one started with a dumpster. Some sealed lead-acid (SLA) batteries at MRDC were on their way out, and I figured I'd try to bring them back to life and find out how much capacity they actually had left."),
      I("assets/img/tb1-sla-batteries.jpg", "The rescued batteries: 12 V, 7 Ah sealed lead-acid packs."),

      H("Bringing them back"),
      P("They showed up deeply discharged, sitting somewhere around 8.5–10 V on packs that should be 12 V nominal. So the first job was a slow recovery charge, done the standard way for lead-acid: constant current at 0.1–0.2C up to about 14.5 V, then constant voltage until the current tapered off to about 0.03–0.05C."),
      P("Right after charging they'd float at about 13.5 V, which looks great but is mostly surface charge, not real stored energy. I bled that off before any measurement counted."),

      H("The discharge rig"),
      P("To actually measure capacity I needed to pull a known load off them and log what happened. I drew up a board in KiCad: an Arduino Uno-style shield with a TO-220 N-MOSFET switching four power resistors, a 100k/10k divider so the Arduino could read the battery voltage, and a screw terminal for the battery."),
      I("assets/img/tb1-circuit.jpg", "The measurement circuit: an NMOS-switched resistive load and a divider into the ADC."),
      P("I looked into getting it fabbed through GT, decided the boards that came out of there weren't good enough, and soldered it up on perfboard instead."),
      I("assets/img/tb1-render.jpg", "The shield layout, rendered in KiCad."),

      H("What the data said"),
      P("From the logged discharges I worked out the coulomb count, state of charge, state of power and delivered capacity. The answer wasn't great: capacity was badly degraded, and every charge-discharge cycle recovered less than the one before. These batteries were past saving, so they went back where I found them."),

      H("What it taught me"),
      P("The rig gave me answers, but it kept showing me its limits:"),
      L([
        "A fixed resistive load meant I couldn't hold a constant current or constant power.",
        "An Arduino ADC across a divider capped the measurement resolution.",
        "There was no real current sensing and no overcurrent protection.",
        "Power was capped by what a handful of resistors could dissipate.",
      ]),
      P("I kept thinking about what a proper instrument would look like, and that turned into V2."),
      LK("Battery Characterization Testbench V2", "#/project/battery-testbench-v2"),
    ],
  },
  {
    slug: "cassie-foot",
    title: "Cassie Foot Development",
    org: "Research · VIP Cassie Foot team",
    date: "2023 – 2024",
    status: "Completed",
    tags: ["Electronics", "Mechanical", "Controls", "Embedded & Software", "Integration", "Manufacturing"],
    cover: IMG(47),
    summary:
      "Sensor-rich robot feet for Cassie: custom MEMS tactile sensor PCBs, a Teensy breakout, sealed electronics enclosures, and a study of how to control the foot's tarsal segments.",
    links: [{ label: "Previous Cassie Foot paper (arXiv)", url: "https://doi.org/10.48550/arXiv.2304.09370" }],
    story: [
      P("Our VIP team was building new feet for Cassie, a bipedal research robot from Agility Robotics. The goal was a foot packed with sensors, so Cassie could feel the ground and keep its footing on slippery or uneven terrain. I joined the electrical subteam and took on as much of the hardware work as I could."),
      I(37, "Cassie with the new foot and electronics mounts."),

      H("A foot that can feel"),
      P("The centerpiece was a soft tactile sensor. I designed a four-layer board (SIG/PWR/GND/SIG) with MEMS barometric pressure sensors embedded in it, each with its own decoupling capacitor and bus pull-ups. Every sensor had the same hardware address, so each one goes through an I2C multiplexer before joining the main bus. I leaned on research papers about similar sensors for the design."),
      I2([42, "The tactile sensor board layout."], ["assets/img/cassie-tactile-3d.jpg", "The tactile sensor board in KiCad 3D."]),
      I("assets/img/cassie-i2c-mux.jpg", "The I2C multiplexer that gives each same-address sensor its own channel."),
      P("When the boards came back, a few M.S. students and I assembled them with solder paste, stencils and a reflow oven. Then we cast silicone over them in molds, so the pressure sensors read contact through a soft skin."),
      I2(["assets/img/cassie-tactile-cast.jpg", "A sensor strip pulled out of its silicone casting."], [44, "The finished tactile sensors placed in the foot."]),

      H("Cleaning up the electronics"),
      P("The prototype wiring needed to become something we could actually test with, so I consolidated the Teensy electronics onto a simple two-layer breakout board. The Teensy is in the system because the Raspberry Pi has no ADCs or hardware capacitive sensing. It reads acoustic and capacitive data from the foot, runs an FFT to pull out features, and passes them over I2C to the Pi's live terrain classification model."),
      I("assets/img/cassie-teensy-proto.jpg", "The prototype Teensy wiring on a protoboard, before the breakout."),
      I2([45, "The Teensy breakout board."], [43, "Breakout layout: power from the Pi's 5V pin, with optional I2C pull-up pads."]),

      H("Sealing it up"),
      P("The electronics had to ride on Cassie's shin, so I designed enclosures that clamp around the cylindrical leg, using what I'd learned about sealed vessels at Theta Composites. Wire glands seal the multicore cables where they enter, and custom gaskets seal the cylindrical face and the Pi enclosure's lid. We wanted polycarbonate, but it wasn't available on campus, so we used CF nylon."),
      I(41, "Exploded view in Onshape. Orange: gaskets. Grey: Pi enclosure. Blue: Teensy enclosure."),
      P("The Pi side didn't need to seal against the leg, so a thin foam from the makerspace worked better there, and it doubled as vibration damping while Cassie walked. Thermal inserts on the Pi side give the Teensy side something to screw into, which makes the clamp."),
      I2([39, "The two halves with gaskets and foam."], [40, "Enclosures with the Pi and the new Teensy breakout, mid wiring integration."]),
      I("assets/img/cassie-teensy-sealed.jpg", "The Teensy enclosure closed up, with the wires leaving through the glands."),
      P("Then the plan changed. The team decided to mount the electronics on top of Cassie instead, which made the shin enclosures obsolete before I could finish testing them. I had planned to:"),
      L([
        "Submerge them to test sealing, moving from Formlabs Flexible gaskets to Elastic, then silicone-cast gaskets, or TPU printed straight onto the enclosure.",
        "Add small gaskets under the screw clamping faces if the glands leaked.",
        "Safety wire or Loctite the clamp screws if Cassie's walking shook them loose.",
      ]),
      I(38, "The enclosures on Cassie's shin, before the design change."),
      P("For the new location I designed stacked mounts in SolidWorks, one platform per component on standoffs. Cutouts hold the glands from the old design, so the multicore cables running up from the foot are anchored and the connections on the Teensy and Pi don't take the strain while Cassie walks."),
      I2([46, "The new top-mounted stack in SolidWorks."], [47, "Mounted on Cassie, wired to a sensorized foot."]),
      I("assets/img/cassie-leg-wiring.jpg", "Wiring the foot's sensor cables up Cassie's leg."),
      I2(["assets/img/cassie-hanging.jpg", "Cassie on the gantry with the sensorized foot."], ["assets/img/cassie-foot-closeup.jpg", "The foot and its stacked electronics up close."]),

      H("Controlling the toes"),
      P("In Fall 2023 I also took on hardware for the foot's control system. The foot has linkages to 'tarsal segments' that can clamp down on the ground when needed, and the question was which control approach the hardware could support: impedance or admittance control for a compliant foot, low-level torque control, or force control. After my balance beam project, it was a chance to go much deeper into controls."),
      I2([49, "The servo winds up UHMWPE string to pull the linkages down, which rotates the tarsals toward the ground."], ["assets/img/cassie-tarsal-linkage.jpg", "The prototype linkage and servo on the real foot."]),
      P("I studied control methods from papers and textbooks, reported hardware options at the lab's post-doc and graduate meetings, and ran tests and calculations on ideas like these:"),
      L([
        "Measuring torque: Hall-effect current sensing, or a low-side shunt with a custom op-amp amplifier. Or, more indirectly, compression load cells between the linkages and the tarsals to measure the force on the ground.",
        "Controlling torque: a low-side power MOSFET to limit current.",
        "Measuring position: tapping the servo's internal potentiometer, DC motors with quadrature encoders, or potentiometers in the tarsal hinge.",
        "Choosing a motor: settle the linkage design, decide the maximum tarsal force, work back through the linkage to the torque the motor needs, then find a motor whose torque-speed curve delivers it fast enough.",
      ]),
      I2(["assets/img/cassie-tarsal-ctrl.jpg", "A tarsal motor controller board I laid out: an ATtiny84 with an encoder port, a motor driver header and a connection to the Pi."], ["assets/img/cassie-tarsal-3d.jpg", "The same board in KiCad 3D."]),
      V("assets/tarsal-mosfet-test.mov", IMG(48), "Testing whether varying the PWM signal on a P-channel MOSFET's gate can predictably limit servo current, and with it the stall torque. The idea came from my GoBabyGo motor experiments."),
      P("We landed on a servo with integrated torque control for low-level torque control, with Hall-effect current feedback. It was the part of the project where I learned and contributed the most."),
    ],
  },
  {
    slug: "mct-tooling",
    title: "Tooling and Automation Prototyping for MCT",
    org: "Research · Advanced Manufacturing Pilot Facility",
    date: "2024",
    status: "Completed",
    tags: ["Mechanical", "Prototyping & Fabrication", "Manufacturing", "Controls"],
    cover: IMG(50),
    summary:
      "Jigs, tooling, and a rotating part stage for a magnetic computed tomography (MCT) device, plus early work on automatically calibrating its resonance with a PID loop.",
    story: [
      P("Georgia Tech's Advanced Manufacturing Pilot Facility is developing a magnetic computed tomography (MCT) device for validating parts at nanometer scale. I helped with two things: tooling to build it, and automation to keep it tuned."),

      H("Jigs and tooling"),
      P("Part of the device is made from plastic tubing that has to be faced on a lathe, and thin tubing doesn't stay round when you clamp it. I designed an adjustable, lockable jig that holds the tube's circular profile while it's cut."),
      I2([51, "The jig modeled in SolidWorks."], ["assets/img/mct-jig-cad.jpg", "The jig assembly, rendered on white."]),
      P("It combines several processes: 3D-printed Onyx, milled Delrin, lathed pins, and a lathe-centering nut."),
      I2([50, "The finished jig."], ["assets/img/mct-delrin.jpg", "A milled Delrin piece of the jig with a lathed pin."]),

      H("A stage for the parts"),
      P("I also designed the acetal stage subassembly that holds and rotates parts during a scan. A modular attachment on top lets parts of different heights sit at the center of the magnetic field."),
      I2([52, "The stage subassembly (grey, right)."], ["assets/img/mct-stage-cad.jpg", "The stage parts on their own."]),

      H("Keeping it in resonance"),
      P("On the automation side, I worked on a PID controller that calibrates a variable capacitor at startup, so the circuit stays in series resonance even as the frequency changes and the dielectric degrades. I got the equipment running and experimented with input filtering and the software design."),
      I("assets/img/mct-calibration-loop.jpg", "The calibration loop: a Python script on the PC steps the motor that turns the variable capacitor through a Phidget driver, and reads the induced EMF from the magnetometer coil through a Digilent ADP."),
      P("Working around machinists taught me a lot of practical DfM and DfA for metals and machined parts, and how to choose materials for the job."),
    ],
  },
  {
    slug: "dsif-gantry",
    title: "Dual-Sided Incremental Forming Gantry",
    org: "Research · Advanced Manufacturing Pilot Facility",
    date: "2025",
    status: "Discontinued",
    tags: ["Mechanical", "Manufacturing", "Testing & Validation"],
    cover: "assets/img/dsif-gantry-cad.jpg",
    summary:
      "A feasibility and cost study for a gantry that holds one forming tool against a KUKA arm for dual-sided incremental sheet forming: a Cartesian and a delta option, sized against Abaqus forming loads.",
    story: [
      P("Incremental sheet forming shapes sheet metal with a small rounded tool that moves over it in passes, so complex parts can be made without custom dies. In dual-sided incremental forming (DSIF), two opposing tools pinch the sheet, which forms better and avoids springback and plate bending, but parts still take several tries of parameter tuning to come out accurate. The lab's goal is a first-pass accurate part through closed-loop, online correction of the process."),
      P("The question was whether the gantry was feasible, and what it would cost. My piece was the mechanical design, CAD and actuator sizing: a gantry carrying one toolhead, working against an opposing toolhead on the lab's 6-DoF KUKA arm, with room for the sensors (forces, full-field strain and temperature) and computing that online correction needs."),
      I("assets/img/dsif-approach.jpg", "The plan: FEA of the forming process sets the loads, the loads size the actuators and structure, and the finished gantry carries the sensing and computing for closed-loop correction."),

      H("Starting from the loads"),
      P("There's little experimental forming-force data in the literature, so the loads came from the team's Abaqus FEA of complete forming runs on three test shapes: a cone, a dome and a pyramid. The averaged forces are modest: about 7–8 kN straight down on the tool, with in-plane forces swinging a few kN either way as the tool circles the part. The peaks are what matter, though. The vertical force spikes past 30 kN on the cone and dome and reaches 60 kN on the pyramid, and in-plane spikes reach roughly 20–45 kN. That's where my 5 kN / 5 kN / −50 kN design load comes from, and those forces sized the stepper motors, screw actuators and structure. For reference we looked at how other groups do it, like Figur's G15, Machina Labs' dual robot arms and Northwestern's parallel-robot cell."),

      I("assets/img/dsif-fea-forces.jpg", "Tool reaction forces from the team's Abaqus simulations of forming a cone, a dome and a pyramid, which I used to set the design loads. Light traces: raw solver output. Bold lines: smoothed."),

      H("Option 1: Cartesian"),
      P("We started with a Cartesian gantry: the forming forces split between X, Y and Z, and the stress path runs all the way to ground through braked casters. The catch is that every axis has to take serious force. I wrote a motor spec calculator in MATLAB that converts stepper torque into screw thrust, so I could check each axis against the load."),
      P("X and Y each need two steppers (24 N·m total) on two ball screws (20.9 kN thrust), with the screws as the bottleneck, which is workable with torque limiting in software. Z needs a high-torque geared stepper (56.5 N·m) on a roller screw rated for 91.6 kN. All of that is before the 2–3× safety factor the manufacturers recommend, so the actuator torque and screw forces got really high."),
      I("assets/img/dsif-gantry-cad.jpg", "My CAD of the Cartesian gantry: X and Y ball screws driven by NEMA 34 steppers under the work bed."),

      H("Option 2: delta"),
      P("That pushed us to look at a delta, like a delta 3D printer: the forming load splits across three vertical actuators, so it's horizontally compact and might be cheaper. A teammate wrote the base function for the force in each arm. I extended it to the full three-axis tool load and swept it across the 1 ft workspace, then fed the Abaqus toolpaths and forces through it with a sweep over arm length."),
      P("It wasn't really better. With 0.6 m arms and the 5 / 5 / −50 kN load, actuator utilization peaked around 50%, too close for the 3× safety factor the roller screw manufacturer recommends, before even counting the arms' own weight. It needs three of the same big roller screws, so its actuators came out only a little cheaper than the Cartesian ones overall, while being much harder to design, parameterize and control, and putting a lot of stress into the spherical bearings."),
      I("assets/img/dsif-delta-utilization.jpg", "My MATLAB map of peak actuator utilization over the delta's X-Y workspace."),

      H("How it ended"),
      P("We presented both options at a design review with a tentative EBOM for each, comparing actuator cost, raw and safety-factored load capability, and footprint. The lab decided the cost was too much, so the project was discontinued."),
    ],
  },
  {
    slug: "rocketry-structures",
    title: "GTXR Structures: Fin Torsion Testing",
    org: "Team · GT Experimental Rocketry",
    date: "2024",
    status: "Completed",
    tags: ["Mechanical", "Testing & Validation", "Manufacturing"],
    cover: IMG(57),
    summary:
      "A test fixture for measuring how well different fin designs resist fin flutter, built to clamp composite fins in an Instron and twist them.",
    story: [
      P("Fin flutter can tear fins off a rocket, and resistance to it depends a lot on a fin's torsional stiffness. Ahead of the summer 2024 launch, the structures team needed a way to compare fin designs, so a group of us built a fixture to twist fins in an Instron machine and measure how they resist."),
      H("Gripping an odd shape"),
      P("A composite fin isn't a flat bar, so normal grips won't hold it. I made clamp blocks that match the fin exactly by subtracting the fin's core geometry from a solid block, plus an offset for the composite layup thickness."),
      I(56, "Clamp blocks modeled in Onshape."),
      P("We printed the blocks in rigid resin and epoxied them to metal plates on a rack and pinion, so the Instron could apply a twist and measure it. The maximum torque and the final angle give the fin's torsional rigidity."),
      I(57, "A fin loaded in the Instron."),
      P("It was my first real look at how structures get designed and tested on a rocket."),
    ],
  },
  {
    slug: "rocketry-avionics",
    title: "GTXR Avionics: Power & DAQ Boards",
    org: "Team · GT Experimental Rocketry",
    date: "2024",
    status: "Completed",
    tags: ["Electronics", "Testing & Validation", "Manufacturing"],
    cover: IMG(59),
    summary:
      "Avionics hardware for the summer 2024 launch: component layout for a buck-converter power board, and assembly and bring-up of a DAQ board.",
    story: [
      P("On the avionics side of the 2024 launch, I worked on the flight computer's boards: reviewing schematics, laying out, assembling and testing."),
      H("Power board"),
      P("I reviewed the schematic and laid out the components for the flight computer's power board, which uses several buck converters. A teammate then routed it."),
      I2([58, "The power board layout, rendered in Altium."], ["assets/img/gtxr-power-fab.jpg", "The fabricated power board."]),
      H("DAQ board"),
      P("I assembled the data acquisition board and brought it up, checking voltages and continuity under the microscope and with a DMM, then confirming it talked over I2C."),
      I2(["assets/img/gtxr-daq-front.jpg", "The bare DAQ board."], [59, "The assembled DAQ board."]),
      I("assets/img/gtxr-daq-microscope.jpg", "Checking solder joints under the microscope."),
    ],
  },
  {
    slug: "balance-beam",
    title: "PID Balance Beam",
    org: "Personal project",
    date: "2023",
    status: "Completed",
    tags: ["Controls", "Embedded & Software", "Prototyping & Fabrication", "Integration"],
    cover: IMG(36),
    summary:
      "A ball-and-beam controller built from scratch: Onshape design, laser-cut and 3D-printed parts, and a hand-written PID loop in Arduino C++. Plus an I2C Wii Nunchuk driver.",
    links: [{ label: "Code on GitHub", url: "https://github.com/iwong29" }],
    story: [
      P("Control systems fascinated me, and I wanted a project that would force me to actually understand them. So I built a balance beam and set out to balance a ring in the middle of it, writing the PID controller myself with no libraries."),
      P("I modeled the beam in Onshape. After tuning a variable studio to match the makerspace laser cutter's kerf, I designed the rest of the parts as sketches to save time. The structure is laser cut, with 3D-printed parts like the servo tower."),
      I(34, "The beam modeled in Onshape."),
      P("An ultrasonic sensor measures where the ring is and an Arduino Uno drives a hobby servo to tilt the beam via a linkage. The servo draws more current than the Arduino can source, so a Raspberry Pi supplies its power, with ceramic and electrolytic capacitors for bypass and local supply."),
      I(36, "The finished beam."),

      H("Tuning"),
      P("A proportional controller alone couldn't settle the ring. Gravity is always accelerating it, so it overshoots again and again."),
      YT("7hNYVgui7ug", "Tuned P controller: poor results."),
      P("The system has no steady-state error, so it didn't need an integral term. A PD controller worked best. The derivative term had to be aggressive to catch the ring before it overshot."),
      YT("GRMQzCFn_8Q", "Tuned PD controller with an aggressive D term: the best this hardware could do."),
      P("Even after a lot of tuning, it couldn't hold the ring dead center to within the sensor's resolution. Though it would require proper modeling to confirm, I believe the servo doesn’t have enough bandwidth to react in time and balance in the middle."),

      H("Extra: a Wii Nunchuk driver"),
      P("For more practice with serial communication, I wrote a driver for a Wii Nunchuk, a simple I2C peripheral, that reads its buttons, joystick and accelerometer. This was initially difficult to get working because I had never used I2C in a way that required writing to multiple registers in sequence in order to get a read."),
    ],
  },
  {
    slug: "gobabygo",
    title: "Custom GoBabyGo Car",
    org: "Outreach",
    date: "2022 – 2023",
    status: "Completed",
    tags: ["Electronics", "Embedded & Software", "Mechanical", "Prototyping & Fabrication", "Manufacturing", "Integration"],
    cover: IMG(10),
    summary:
      "A ride-on car adapted for a toddler with cerebral palsy: includes new 3D-printed dashboard, large switches, ultrasonic collision detection, and two custom PCBs linked by radio for a parent e-stop.",
    links: [{ label: "Firmware on GitHub", url: "https://github.com/iwong29" }],
    story: [
      P("Through my FRC team's outreach with the Loudoun Disabilities Service Board, I took on a toy ride-on car for a toddler with cerebral palsy."),
      P("We started with an initial discovery of requirements via a call with the parents. The toddler couldn't use the foot pedals, and the small buttons on the dashboard needed fine motor control she didn't have. My job was to make the car something she could drive."),
      I(9, "The original car and dashboard. The small buttons need fine motor control."),

      H("Replacing the Dashboard"),
      P("The first step was a new dashboard with controls she could use. The dashboard attached using 3 mirrored screw holes on each side. These screw holes sat at different lengths and planes to each other, and had off-angle axes. Before printing the full thing, I ran dimensional test prints to check the screw-hole positions. These ended up being inaccurate because parts geometry changes how it shrinks during cooling, so I ended up having to test with a full-size dashboard."),
      I(15, "Dimensional test prints. These didn’t work."),
      P("The dashboard prints in two halves, epoxied together and fastened with M5 screws. I ran a Von Mises stress analysis to find where impacts and forces on the front would concentrate stress."),
      I2([16, "The back of the dashboard."], [13, "Stress analysis of the panel."]),
      P("The final dashboard has all toggle switches swapped for levered interfaces with a large handle glued onto them. It also includes labels, a place for the radio, a pilot light, and the drive button. To keep screws from vibrating loose, I used nylon locknuts where I could and screwed straight into the PLA elsewhere. Even though I used machine screws and not self-tapping screws, cutting threads directly into the PLA raises the prevailing torque and is a quick option for vibrating assemblies when loctite isn’t available, as long as the joint isn’t load bearing."),
      I(12, "The final dashboard design."),
      I2([11, "Right side of the finished panel."], [14, "Left side of the finished panel."]),

      H("Making PLA survive outside"),
      P("PLA was my only material option, which isn't ideal for something that lives outdoors. I printed several iterations to test joining methods, materials, screw-hole sizes and slicer settings. A single half of the dashboard took about a 36 hours to print on my Ender 3 V2."),
      I(33, "Dashboard iterations."),
      P("I tuned the Cura settings for the smoothest finish I could get and smoothed the seam between the halves by ironing it with a soldering iron. Then every part got rubber sealant, UV-resistant gloss and heat-resistant spray."),
      I2([29, "Smoothing the finish."], [32, "Sealed and coated parts."]),

      H("Controlling the Car"),
      P("I added a stop button to the steering wheel by cutting a hole with a Dremel and fitting one of the JellyBean switches from my earlier project. An ultrasonic sensor on the front, in its own printed enclosure, stops the car before it hits anything."),
      I2([30, "A JellyBean stop button on the steering wheel."], [31, "The ultrasonic sensor enclosure."]),
      P("Looking back, the ultrasonic sensor should have had its own small microcontroller, so the main board could get an interrupt instead of polling a distance threshold."),

      H("Teaching myself electronics"),
      P("I first planned to replace the car's circuit board entirely, then decided to design a board that works alongside it. To understand what I was controlling, I probed the motors and the preexisting drive circuit board to find the voltage and current of the motors. I drove the motors with my own L293D H-bridges and studied how voltage, speed, load torque and current relate."),
      I(19, "Driving the car's motors with my own H-bridges."),
      P("I tested anything I wasn't confident in before committing to a board, like the BJT circuits for the 12V pilot light and a flyback diode on the relay coil. For that I built a makeshift bench supply out of a buck converter and two 9V batteries."),
      I2([18, "Verifying circuits on the breadboard."], [17, "The improvised DC power supply."]),
      P("The drive controller runs on an ATmega328P, with a buck converter stepping the 12V battery down to 3.3V. It reads the drive button, stop button, emergency-stop radio and ultrasonic sensor and decides whether the car should move. The pedal switch circuit is rerouted to a relay on my board. To keep the firmware simple, the buttons and radio use pin-change interrupts. Because AVR microcontrollers don’t have many external interrupts, pin change interrupts can be used instead. All the pins on one port are tied to an interrupt. If any pin in the port sees an edge, it triggers. Then the ISR can do a manual read to find out which one triggered. With those taken care of, only the ultrasonic sensor has to be polled."),
      I(21, "The drive controller schematic."),
      P("I spent months and hundreds of hours research PCB and circuit design, then designing and redesigning the four-layer board (SIG/GND/GND/SIG)."),
      I2([20, "The drive controller board layout."], ["assets/img/gbg-drive-pcb-fab.jpg", "The fabricated drive controller board."]),
      I("assets/img/gbg-drive-3d.jpg", "The drive controller board in KiCad 3D."),

      H("Remote Control"),
      P("The parents needed a way to stop the car from a distance, so I built a radio remote. Both boards use an RFM69HCW radio to talk to each other."),
      I2([23, "The remote: power LED, power switch, e-stop switch and antenna."], [22, ""]),
      P("I put a lot of thought into assembly. Every component goes in from the back compartment so nothing can be pulled out from outside, and the antenna hole is tapered so the antenna exits from inside but can't slip through."),
      I(26, "Inside the finished remote."),
      P("The remote board is a simple two-layer design (PWR/GND). Three AA batteries feed an LDO regulator for 3.3V, and an ATtiny84, programmed off-board, runs it."),
      I2([24, "The remote schematic."], [28, "The remote board layout."]),
      P("It was my first PCB assembly, soldered by hand. The LDO regulator was tiny, and it took a few rounds with a multimeter to get the board working."),
      I2([25, "Hand-soldering my first board."], [27, "First power-on."]),

      H("Project Handoff"),
      P("I couldn't finish assembling and testing the drive controller before leaving for college, so I handed the project to a younger aspiring computer engineer and guided them through finishing it. Teaching someone what I'd learned turned out to be one of the best parts."),
      P("This project was the first time I committed to learning something completely new in engineering. It took months and hundreds of hours worth of uncertainty and obsession. It also was the first time I felt imposter syndrome about trying to learn something new in engineering, and established the feeling that I try to chase in all of my future engineering endeavors in order to learn as much as possible. The skills I learned in this project also directly contributed to landing my first internship at Tesla for Electronics FA just half a year later."),
    ],
  },
  {
    slug: "jellybean",
    title: "JellyBean Switch",
    org: "Outreach",
    date: "2022",
    status: "Completed",
    tags: ["Mechanical", "Prototyping & Fabrication", "Manufacturing"],
    cover: IMG(7),
    summary:
      "Reverse-engineered an assistive JellyBean switch so students with cerebral palsy can interface with computers, at a small fraction of the original's cost.",
    story: [
      P("JellyBean switches are big, easy-to-press buttons that let students with fine-motor skill disabilities use computers. They're also expensive, so schools in our county system never had enough. Through my FRC team's outreach with the Loudoun Disabilities Service Board, I set out to make a version anyone could 3D print."),
      I(8, "The original JellyBean switch I reverse engineered."),

      H("Mechanism Reverse Engineering"),
      P("I took apart how the original button to try and see the mechanism. Unfortunately, it was hard to determine exactly how it worked. It would not completely disassemble, and the part of the button that presses was held captive to the base."),
      I("assets/img/img-0024-063b07.jpg", ""),
      P("Eventually, I chose to try and just mimic the functionality without focusing too much on mimicking the mechanism itself. I came up with a couple iterations of designs as I tried to shrink the button to the size of the target button."),
      I("assets/img/69337958549-4a30323e-82a2-438f-ae16-232cd0406805-dec108.jpg", "Initial design that was too thick"),
      I2([6, "The printed switch, modeled in Onshape."], [5, "Exploded view: cap, plunger, tactile switch, switch mount, housing and base."]),
      P("After that, I printed more and more iterations to experiment with the borders and boundaries of the mechanism. The button has to switch reliably from being pushed anywhere on the face of the button at different angles."),
      P("The button uses a TS jack interface that is soldered to a button. A dab of hot glue secures the button in place. TS jacks are technically audio interfaces but are robust connectors to use with computers."),
      I("assets/img/jellybean-printed.jpg", "The finished 3D-printed switch."),

      H("Assembly and Work Instructions"),
      P("A design only helps if people can build it, so I wrote manufacturing and assembly instructions and trained other students to make the buttons. This included printing, soldering, and assembly."),
      P("The new switch works the same as the original for a small fraction of the cost, and the designs went out across the school system so special-needs classrooms could make their own."),
      YT("Lbi5giaXA0E", "Demonstration video from the Disabilities Service Board."),
    ],
  },
  {
    slug: "hs-research",
    title: "Robotic Arm with Jamming Gripper",
    org: "Research · High school",
    date: "2021 – 2022",
    status: "Discontinued",
    tags: ["Mechanical", "Embedded & Software", "Prototyping & Fabrication", "Integration"],
    cover: IMG(1),
    summary:
      "A 5-DoF robotic arm that picks up a rod and rotates it to a 'safe' angle to minimize torque on the motor shaft, with a pneumatic granular-jamming gripper and a torque load cell.",
    story: [
      P("My STEM magnet high school required two years of independent research. I chose to build a robotic arm that could pick up a rod and rotate it to a 'safe' angle, minimizing the torque a heavy load puts on the motor shaft. I didn't know CAD, 3D printing or electronics when I started, so I taught myself all of it along the way."),

      H("The Robotic Arm"),
      P("The central motor connects through a shaft coupler to a torque load cell, then to the gripper. The gripper is a granular jamming gripper: a bag of small particles that flow around an object locks rigidly when a vacuum is pulled. The system consists of an air compressor, a solenoid valve, and a Venturi vacuum."),
      P("The arm itself is 2 degrees of freedom that is mounted onto a Cartesian 3D printer for total of 5 DoF."),
      I2([1, "The arm, load cell and jamming gripper."], ["assets/img/arm-overview.jpg", "The full setup, with the air compressor for the pneumatics."]),
      I2([4, "The mount and gripper, designed in Onshape."], [3, "Calibrating the torque load cell."]),
      P("I zeroed and calibrated the load cell in both directions to account for hysteresis, checking readings with both the Arduino and a multimeter."),

      H("The electronics"),
      P("An Arduino runs the entire system. It connects to two L298N motor drivers and the load cell amplifier. The gripper kept leaking air due to difficulties modifying the gripper system for o-rings and gaskets, so I switched to a vacuum pump driven by a relay module I built myself. The system still leaks air with the vacuum pump, but it can pull continuous air which allows for some gripping force. A Venturi vacuum relies on continuous vacuum being pulled by the release of compressed air, which will decrease in strength over time as compressed pressure drops."),
      I("assets/img/arm-relay.jpg", "The relay module I built to drive the vacuum pump."),
      I(2, "The electronics. The L298Ns are mounted to a primitive fan system to keep them cool. L298Ns are old and use H-bridges made from BJTs, which are extremely inefficient."),

      H("What I took from it"),
      P("I didn't finish the arm, mostly because of hardware problems and running out of time. I kept working on it over winter and summer breaks for a while before discontinuing it. Many of those problems make sense to me now, like motor driver current limits and sealing a pneumatic system, and they taught me a lot of best practices the hard way."),
    ],
  },
  {
    slug: "cat-feeder-power-board",
    title: "Smart Cat Feeder Power Board",
    org: "Personal project",
    date: "2025",
    status: "Completed",
    tags: ["Electronics", "Integration", "Testing & Validation"],
    cover: "assets/img/catfeeder-assembled.jpg",
    summary:
      "A Raspberry Pi hat that powers and drives a smart cat feeder: dual buck converters from a 20V laptop supply and MOSFET-switched motor and pump outputs. I mentored a friend through designing and building it, from schematic to a working board.",
    story: [
      P("A friend was building an internet-connected outdoor cat feeder, and I mentored him through designing and building its power board in KiCad. The board is a hat for a Raspberry Pi Zero 2W that powers the Pi and switches the feeder's motor and water pump. It was fabricated, assembled and tested, and it powers the Pi and drives the loads."),
      I2(["assets/img/catfeeder-render.jpg", "3D render of the board."], ["assets/img/catfeeder-assembled.jpg", "The assembled board."]),

      H("The board"),
      L([
        "Power: a 20V input from a repurposed laptop supply, with two buck converters making 12V for the DC motor and 5V for the water pump and the Pi.",
        "Switching: logic-level MOSFETs, so the Pi's 3.3V GPIO can switch the motor and pump directly.",
        "Protection: flyback diodes across the inductive loads to clamp the kickback when they turn off.",
        "Process: component selection, footprint assignment, layout and fabrication, all in KiCad.",
      ]),
      I2(["assets/img/catfeeder-schematic.jpg", "The power board schematic."], ["assets/img/catfeeder-layout.jpg", "The PCB layout."]),

      H("Bring-up"),
      P("The board was assembled by hand and tested rail by rail before connecting the Pi and the loads."),
      I("assets/img/catfeeder-bare.jpg", "The bare board, ready for soldering."),
      I("assets/img/catfeeder-assembled.jpg", "The assembled board."),
    ],
  },
  {
    slug: "spotify-controller",
    title: "Spotify Controller",
    org: "Personal project",
    date: "2026",
    status: "In progress",
    tags: ["Electronics", "Embedded & Software", "Integration"],
    cover: "assets/img/spotify-cad-assembled.jpg",
    summary:
      "A one-tap 15-second rewind or skip for Spotify in the car: a standalone LTE device with capacitive-touch pads in its enclosure that calls Spotify's API directly. Board fabbed, parts on the way.",
    links: [{ label: "Code on GitHub", url: "https://github.com/IWong29/spotify-controller" }],
    story: [
      P("I practice singing in the car, and I wanted to rewind or skip 15 seconds in Spotify with one tap, without digging through CarPlay menus or waiting on Siri. It sounds like a button. It turned out to drag in TLS, cellular RF, capacitive sensing and automotive power."),

      H("Why it's harder than it sounds"),
      P("A Spotify seek is an HTTPS call with OAuth token management, so it needs a real TLS stack and enough RAM. That ruled out an ATtiny and pushed me to an ESP32-S3."),
      P("I didn't want to tap the car's phone connection or its Wi-Fi either, so the device has its own cellular link: a SIM7080G LTE-M/NB-IoT modem on a one-time flat-rate IoT SIM. The rule was zero subscription, not even $0.50 a month. Estimated latency is about 0.4–0.8 s per press, as long as I keep the TLS connection open and turn off the modem's power saving."),

      H("Build log"),
      P("Nov 5–6: my first plan tapped the 2019 Tucson's steering-wheel button resistor ladder, through a high-impedance divider with a 10 nF cap and a BAT54S clamp. The problem: a passive tap means the head unit still reacts to every press."),
      P("Nov 10: I dropped physical buttons for capacitive touch built into the enclosure. Raised bosses on the 3D-printed case act as the pads, with copper foil inside, solid infill under each pad and 2–3 mm of plastic as the dielectric. That killed the ladder tap and the long, noisy pad wires in one go. The same day I settled the rest:"),
      L([
        "ESP32-S3, using its native touch channels.",
        "Power from the car's USB port (5 V / 2.1 A), with a separate USB-C port for programming.",
        "An external FPC LTE antenna on U.FL. An on-board antenna would need an 80–100 mm ground plane at 700–850 MHz, which won't fit on a board of about 35 × 25 mm.",
        "A PLA enclosure to start, moving to something like ASA if cabin heat gets to it.",
      ]),
      P("Nov 10–11: I tried doing the layout and routing with AI, with Claude Code driving KiCad. It was a disaster, so I did it myself, including hand-routing the 50 Ω RF trace and teaching myself RF matching along the way (pi-network footprints, and why external antennas rarely need tuning)."),
      I("assets/img/spotify-sch-modem.jpg", "The modem sheet: SIM7080G with VBAT filtering, transistor level shifters to the ESP32, nano-SIM with ESD, and the RF path to the U.FL through a pi-match footprint."),
      P("The priority was low profile, so everything had to be tight to keep the board as small as possible. In the end the size is set by how many blocks fit: the modules, chips and regulators. The passives can usually fill the spaces in between."),
      I("assets/img/spotify-pcb-3d.jpg", "Rev A in KiCad 3D: USB-C, nano-SIM, U.FL and the SIM7080G on the left, the ESP32-S3 module and bulk caps on the right."),
      I2(["assets/img/spotify-pcb-top.jpg", "Top side."], ["assets/img/spotify-pcb-bottom.jpg", "Bottom side: the buck, level shifters, ESD and BOOT/RESET buttons, with the modem's GND solder holes in the middle."]),
      P("Rev A has four touch channels in hardware (two used in firmware for now), an LED per channel plus status LEDs, and 0603 as the smallest passive, so I can assemble it by hand, with hot air for the modem. Layout passed review on Nov 27, and on Nov 30 the BOM was done and the board went to fab."),
      I("assets/img/spotify-enclosure.jpg", "Enclosure CAD: a two-part printed case with the four touch pads on the lid and a window for the status LED."),

      H("The enclosure"),
      P("The enclosure CAD, on the other hand, is where AI earned its keep. Claude generated it, and with some prompting and a few rounds of revision it was done. The four raised bosses on top are the touch pads. AI CAD is slower than doing it myself, but that's fine: it saved me hands-on hours, because I can let it run while I work on the hardware. Claude Code can also slice the model and send it straight to the printer, which makes rapid prototyping a lot faster."),
      I2(["assets/img/spotify-cad-exploded.jpg", "Exploded view: lid with the four touch pads, the Rev A board, and the base."], ["assets/img/spotify-cad-assembled.jpg", "The assembled enclosure, with the USB-C port on the side."]),

      H("Where it stands"),
      P("The board is fabbed and the parts are on the way. Assembly, firmware, the enclosure and SIM activation are still to do, and nothing is working on hardware yet."),
    ],
  },
  {
    slug: "wind-turbine-mppt",
    draft: true, // in progress: hidden from the public Beta Portfolio until it's ready
    title: "Wind Turbine with MPPT Control",
    org: "Personal project",
    date: "2026",
    status: "In progress",
    tags: ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration"],
    cover: "assets/img/wind-turbine-build.jpg",
    summary:
      "A horizontal-axis wind turbine using a hoverboard hub motor as the generator and an ODrive as an active rectifier, so MPPT becomes a torque control law.",
    story: [
      P("The idea: use a hoverboard hub motor as the generator and an ODrive as an active rectifier, so maximum power point tracking becomes a torque control law. COTS hardware first, custom power electronics later. Phase 1 is the ODrive generating into a brake resistor, phase 2 is real blades in real wind, and phase 3 is a battery, BMS and tower."),
      I("assets/img/wind-turbine-build.jpg", "Early hardware on the extrusion frame."),

      H("The decisions that shape it"),
      L([
        "Active rectifier instead of a diode bridge and DC-DC: direct torque control, sinusoidal currents, and harvesting at low speed with no diode dead zone.",
        "MPPT law: τ = k·ω² as a baseline, with slow perturb-and-observe on k, so no wind sensor is needed. The power signal comes from a downstream DC shunt.",
        "Two-stage charging: ODrive (MPPT) into a DC bus and brake resistor, then a bidirectional buck-boost (CC/CV) into a pack with its own BMS. One torque knob can't do MPPT and CC/CV at the same time.",
        "Bus voltage has to stay above peak back-EMF with 1.2–1.3× margin, or the FET body diodes rectify uncontrolled. Setpoint 40–48 V, never 56 V.",
        "Torque is the only knob: braking is always a function of ω, with a hard-coded direction guard.",
      ]),

      H("Build log"),
      P("Nov 12–13: brought up an ODrive v3.6, updating firmware from 0.4.10 to 0.5.4, and measured the motor at R ≈ 0.335 Ω and L ≈ 370 µH. Sensorless control fell apart at low speed, so I switched to the halls."),
      P("Nov 13–15: the halls threw ILLEGAL_HALL_STATE errors, which I traced to PWM noise. 22 nF caps fixed it, with a cutoff around 2.2 kHz set by the pull-up resistor. Closed-loop hall control works."),
      P("Nov 14–15: a two-point back-EMF measurement gave Kv ≈ 25.8 rpm/V and Kt ≈ 0.32 N·m/A, way off the 16 I'd assumed, so I had to resize the tip speed ratio and bus voltage. The friction floor is 0.15 N·m static and 0.11 N·m kinetic, which puts self-start around 2 m/s. Velocity loop tests showed 32% overshoot at the baseline integral gain and about 80% at 4×."),
      P("Nov 15: the bus tripped overvoltage during regen. The firmware said it was dumping about 56 A into the brake resistor, but the bus voltage kept climbing anyway. A forced-brake test showed why: both bundled 0.5 Ω resistors were open circuit. I ordered 2 Ω replacements and wrote up the debugging steps as a procedure I can reuse."),
      P("Nov 29: blade v2. A 3-blade upwind rotor, R = 1.0 m, SG6043 airfoil, designed for 6.5 m/s at a tip speed ratio of 6.5 (about 403 rpm), going from QBlade XFOIL into BEM. The spar is telescoping carbon fiber tubes, 12×10 down to 4×2, with a 12×10 sleeve at the root after a bending check showed about 230 MPa in a single 10×8 tube. The blades get plywood ribs, 3D-printed leading- and trailing-edge formers, and a MonoKote skin."),
      P("Dec 2: the second motor's halls are dead, so I swapped motors for the wind-emulator rig."),
      I("assets/img/wt-rig-parts.jpg", "3D-printed parts for the wind-emulator rig: crank handle, motor mount, face mount and shaft coupler adapter."),
      P("Where it stands: phase 1 is nearly done, pending the resistor swap and a regen check. Blades and tower come later."),
    ],
  },
  {
    slug: "workbench",
    title: "Engineering Workbench",
    org: "Personal project",
    date: "2025",
    status: "Completed",
    tags: ["Prototyping & Fabrication"],
    cover: "assets/img/workbench.jpg",
    summary:
      "My home workbench, built around a work table I bought for it: a lumber frame, pegboard wall, mounted monitor and storage on top.",
    story: [
      I2(["assets/img/workbench-1-table.jpg", "The bare work table."], ["assets/img/workbench-2-frame.jpg", "Frame, pegboard and monitor up."]),
      I2(["assets/img/workbench-3-lights.jpg", "Lights and storage on top."], ["assets/img/workbench-4-night.jpg", "At night."]),
      I("assets/img/workbench-printed-parts.jpg", "Parts I designed and printed for it: pegboard holders for my multimeter, calipers, pliers, hex keys, a bin and wire, plus the light brackets and a parts tray."),
      P("The ceiling of the frame started to bend under the weight of all the storage on top, so I added 2x2 stiffeners underneath it."),
      I("assets/img/workbench.jpg", "The finished workbench, in use."),
      I("assets/img/workbench-5-now.jpg", "The workbench today."),
      P("For soldering, I added an arm with a fan to clear the fumes. Its joints hold their position by screw friction, so I can swing it where I need it. It's not great, but it works for now."),
      I2(["assets/img/workbench-fan-arm.jpg", "The screw-friction adjustable fan arm."], ["assets/img/workbench-fan-arm-cad.jpg", "The fan arm in CAD."]),
    ],
  },
  {
    slug: "squirrel-feeder",
    title: "Automatic Squirrel Feeder",
    org: "Personal project",
    date: "2024",
    status: "Discontinued",
    tags: ["Mechanical", "Electronics", "Prototyping & Fabrication", "Integration"],
    cover: IMG(53),
    summary:
      "A microcontroller-free feeder for a squirrel that kept visiting my dorm, built from makerspace scrap: an Archimedes-screw dispenser validated by FEA, driven by a 555 timer circuit simulated in LTspice.",
    story: [
      P("A squirrel kept visiting my dorm window, so I decided to feed it automatically. I gave myself some constraints: use scrap parts from the makerspace, no microcontroller, and as little CAD as possible, to practice building things by hand."),
      H("Mounting it"),
      P("I measured the windowsill and built a mount for the feeder. Hanging the feeder off a cantilever creates a moment, so a vertical wooden plank braces against the building, with an elastic element keeping it in contact despite the loose tolerances of the build."),
      I(53, "The windowsill mount."),
      H("The dispenser"),
      P("An Archimedes screw dispenses the food. Large food like acorns could jam it, so I ran an FEA study to make sure the motor would stall before the screw broke. I fixed the bottom of the screw where the motor shaft enters, applied the motor's maximum torque, and added pressure on the threads from the food."),
      I2([54, "FEA of the screw under stall torque."], [55, "Refined mesh at the high-stress transition."]),
      P("The model showed a risk of the screw shearing at the transition from the shaft coupling to the screw, so I enlarged that fillet and raised the minimum safety factor well above where it started. I refined the mesh around the corners where I expected high stress and kept the elements close to equilateral."),
      P("The model has a real limitation: it treats the screw as isotropic PLA, which really only holds for something like an injection-molded thermoplastic. FDM prints aren't isotropic. Even if a part were thin enough to be almost entirely solid walls with very little infill, those walls are still weaker between layers than along them. I added extra safety factor to cover the gap, but the analysis is an estimate, not a guarantee."),
      H("The electronics"),
      P("Without a microcontroller, the timing comes from a 555 timer wired as a one-shot. Pressing a button triggers the 555, and its output drives the gate of a low-side NMOS that switches the gear motor on for one dispense. The motor only ever needs to turn one way, so a single MOSFET is enough, with a flyback diode across the motor to protect it from inductive spikes."),
      P("Before building anything, I validated the circuit in LTspice XVII. I wrote a custom SPICE model for the NMOS and a pulse source with a switch model to simulate pressing the button, then checked that one press gives one clean, timed motor pulse."),
      I("assets/img/squirrel-ltspice.jpg", "LTspice simulation: the button press (blue) and the timed motor output (green), above the 555 one-shot and NMOS motor driver schematic."),
      P("The dispense time is set by the 555's timing resistor and capacitor. Once the simulation checked out, I built it on a breadboard and swapped the fixed timing resistor for a potentiometer, so I could dial in how long each dispense runs, and with it how much food comes out."),
      I("assets/img/squirrel-breadboard.jpg", "The breadboard prototype: 555 timer, NMOS and timing potentiometer driving the gear motor and printed screw."),
      P("The next step was a PCB with a three-cell Li-ion battery system, including a BMS and USB charging, so the feeder could run on the windowsill without a wall outlet."),

      H("Discontinuation"),
      P("I machined and printed the parts, prototyped and simulated the circuit, and started the battery PCB. Then I moved out of that dorm, and I discontinued the project to work on more ambitious ones."),
    ],
  },
];

// In-progress work, shown under the project catalog. Add a `text` when there's something to say.
window.IN_PROGRESS = [
  { title: "Big Dynamometer", org: "Personal project", date: "2026", tags: ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration", "Testing & Validation"], text: "Details coming soon." },
];
