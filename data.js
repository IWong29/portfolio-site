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
    "I like building robots and machines from start to finish, owning the whole hardware stack, from mechanical and electronics design to controls and firmware. I enjoy using first principles and analysis to drive a design, then getting real hardware in hand to test it. I'm always starting new projects and honing new skills along the way. More than anything, I want to understand how the world around me is designed and built, and to build some of it myself.",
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
    org: "Personal project · built with Claude",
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
        text: "An experiment in building an embedded project mostly with Claude: a physical controller for Spotify playback, to test how far AI could carry a hardware project from idea to working code.",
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
      "A programmable electronic load for battery discharge testing: linear-mode MOSFET current sinks under analog closed-loop control, an STM32, precision current sensing, active cooling and Ethernet data logging.",
    story: [
      P("To characterize a battery properly you need to discharge it on purpose: at a constant current (which you need for an accurate Peukert exponent), at a constant power, or along a load profile. V2 of my testbench is a programmable electronic load built for that. It's designed for packs from 1S to 12S (3 V to 50.4 V) at up to 25 A and 300 W."),
      I("assets/img/tb2-render.jpg", "The four-layer board, rendered in KiCad."),

      H("Sinking current with a MOSFET"),
      P("The load is a high-power N-channel MOSFET held in its saturation region, so it acts as a controlled current sink. I chose a planar MOSFET over a modern trench MOSFET on purpose. Trench parts are built for fast switching and low on-resistance, with a high cell density and high gain, which makes them prone to hot spots and thermal runaway when they sit in linear operation (the Spirito effect). A planar part's lower cell density keeps it more stable there."),
      P("An op-amp drives the gate. The microcontroller's DAC sets the commanded current at one input, and a shunt measuring the actual current closes the loop at the other."),

      H("Sharing current between parallel MOSFETs"),
      P("One MOSFET can't safely take the whole load, so each channel runs four sinks in parallel. That creates a problem: threshold voltage varies by a volt or more between parts, and it drops as a MOSFET heats up. With a shared gate drive, one MOSFET would take more than its share, get hotter, and take even more."),
      P("So each MOSFET gets its own op-amp and low-side shunt, and its own inner current loop. A high-side shunt measuring the channel's total current gives an outer loop that keeps the sum where it should be. A divider scales the 0 to 3.3 V DAC signal down to the shunt's millivolt range, so the full DAC range maps onto each sink's share of the current."),
      I("assets/img/tb2-blocks.jpg", "Floorplan of the board's functional blocks."),

      H("Making the loop stable"),
      P("I modeled the loop in the frequency domain from the datasheets: the op-amp's open-loop gain, the MOSFET's transconductance, the pole from the gate resistor and the MOSFET's input capacitance, and the current sense amplifier's bandwidth. Transconductance grows with the square root of drain current, so the worst case for stability is at full current."),
      P("Uncompensated, the loop had negative phase margin, so it would oscillate. A single dominant pole couldn't fix it, because the DC loop gain was too high and the op-amp already has a dominant pole of its own. Instead I used a Type II compensator in the op-amp's feedback: an integrator for zero steady-state error, a zero for phase boost, and a high-frequency pole to roll off noise. In effect it's an analog PI controller."),
      I2(["assets/img/tb2-type2.jpg", "One sink's control loop with its Type II compensation network."], ["assets/img/tb2-bode.jpg", "Bode plot of the compensated loop."]),
      P("The first tuning gave about 66° of phase margin, close to a Butterworth response, but with a crossover above 400 kHz. That's right at the current sense amplifier's bandwidth, where my single-pole model of it stops being trustworthy, so I retuned for a crossover near 200 kHz. That doubles the settling time, which the load can easily afford, in exchange for a loop I can actually predict."),

      H("Getting the heat out"),
      P("At 25 A, the input switch MOSFETs alone need a heatsink path of about 3 °C/W or better to keep their junctions under 150 °C. Because on-resistance rises with temperature, finding that number meant solving an implicit heat equation instead of a single division. A first-pass FEA put a passive heatsink of the right size at roughly 8 to 10 °C/W, so the design uses active cooling: a fan mounted on top of the heatsink, blowing into the fin channels so the air flows straight through them."),

      H("The rest of the board"),
      P("An STM32G474 runs the test sequences and the DAC setpoints. Data streams out over Ethernet through a W5500, and an INA240 measures current precisely. The board also has reverse-polarity protection on the battery input, thermistors for temperature monitoring and plenty of test points for bring-up."),
    ],
  },
  {
    slug: "rotary-inverted-pendulum",
    title: "Rotary Inverted Pendulum",
    org: "Personal project",
    date: "2025 – 2026",
    status: "In progress",
    tags: ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration"],
    cover: "assets/img/pend-ctrl-render.jpg",
    summary:
      "A rotary inverted pendulum with my own six-layer motor controller board: an STM32G4, a three-phase gate driver and MOSFET bridge, phase current sensing and encoder feedback.",
    story: [
      P("A rotary inverted pendulum balances a free-swinging arm upright by spinning the base it hangs from. It's a classic controls problem, and I'm building mine with my own motor controller instead of an off-the-shelf driver."),
      I("assets/img/pend-ctrl-render.jpg", "The controller board, rendered in KiCad."),

      H("The controller board"),
      P("The board is a six-layer design built around an STM32G473. A DRV8305 three-phase gate driver runs a MOSFET bridge, with a 5 mΩ shunt on each phase for current sensing and an INA238 monitoring the bus. A quadrature encoder input reads the pendulum's angle."),
      P("USB-C with an FT231X USB-to-UART bridge handles programming and logging. A buck converter and a step-down regulator generate the 5 V and 3.3 V rails, and ESD protection sits on the external connectors."),
      I2(["assets/img/pend-ctrl-top.jpg", "Top view: the three phase outputs (A, B, C) across the top."], ["assets/img/pend-ctrl-layers.jpg", "All copper layers of the layout."]),
    ],
  },
  {
    slug: "small-motor-dyno",
    title: "Small Motor Dynamometer",
    org: "Personal project",
    date: "2026",
    status: "In progress",
    tags: ["Mechanical", "Electronics", "Embedded & Software", "Controls", "Integration", "Testing & Validation"],
    cover: "assets/img/dyno-cad.jpg",
    summary:
      "A bench dynamometer for characterizing small PMSMs, measuring torque, speed and efficiency maps with a rotary torque sensor and custom FOC firmware on an ESP32.",
    story: [
      P("Datasheets for small brushless motors rarely tell you how they actually perform across their operating range. This dynamometer measures it directly: torque, speed and efficiency maps from a rotary torque sensor, with custom field-oriented control firmware on an ESP32. An in-house motor driver PCB is on the way."),
      I("assets/img/dyno-cad.jpg", "Work-in-progress CAD of the dyno bench."),
      I2(["assets/img/dyno-absorber.jpg", "The absorber actuator, which loads the motor under test."], ["assets/img/dyno-bench.jpg", "The bench setup at home."]),
      I("assets/img/dyno-bringup.jpg", "Bring-up: the motor under test, inline torque sensor and absorber, wired up on a breadboard."),
    ],
  },
  {
    slug: "battery-testbench-v1",
    title: "Battery Characterization Testbench V1",
    org: "Personal project · reviving SLA batteries",
    date: "Fall 2025",
    status: "Completed",
    tags: ["Electronics", "Embedded & Software", "Integration", "Testing & Validation"],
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
      I(42, "The tactile sensor board layout."),
      I("assets/img/cassie-i2c-mux.jpg", "The I2C multiplexer that gives each same-address sensor its own channel."),
      P("When the boards came back, a few M.S. students and I assembled them with solder paste, stencils and a reflow oven. Then we cast silicone over them in molds, so the pressure sensors read contact through a soft skin."),
      I(44, "The finished tactile sensors placed in the foot."),

      H("Cleaning up the electronics"),
      P("The prototype wiring needed to become something we could actually test with, so I consolidated the Teensy electronics onto a simple two-layer breakout board. The Teensy is in the system because the Raspberry Pi has no ADCs or hardware capacitive sensing. It reads acoustic and capacitive data from the foot, runs an FFT to pull out features, and passes them over I2C to the Pi's live terrain classification model."),
      I("assets/img/cassie-teensy-proto.jpg", "The prototype Teensy wiring on a protoboard, before the breakout."),
      I2([45, "The Teensy breakout board."], [43, "Breakout layout: power from the Pi's 5V pin, with optional I2C pull-up pads."]),

      H("Sealing it up"),
      P("The electronics had to ride on Cassie's shin, so I designed enclosures that clamp around the cylindrical leg, using what I'd learned about sealed vessels at Theta Composites. Wire glands seal the multicore cables where they enter, and custom gaskets seal the cylindrical face and the Pi enclosure's lid. We wanted polycarbonate, but it wasn't available on campus, so we used CF nylon."),
      I(41, "Exploded view in Onshape. Orange: gaskets. Grey: Pi enclosure. Blue: Teensy enclosure."),
      P("The Pi side didn't need to seal against the leg, so a thin foam from the makerspace worked better there, and it doubled as vibration damping while Cassie walked. Thermal inserts on the Pi side give the Teensy side something to screw into, which makes the clamp."),
      I2([39, "The two halves with gaskets and foam."], [40, "Enclosures with the Pi and the new Teensy breakout, mid wiring integration."]),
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

      H("Controlling the toes"),
      P("In Fall 2023 I also took on hardware for the foot's control system. The foot has linkages to 'tarsal segments' that can clamp down on the ground when needed, and the question was which control approach the hardware could support: impedance or admittance control for a compliant foot, low-level torque control, or force control. After my balance beam project, it was a chance to go much deeper into controls."),
      I(49, "The servo winds up UHMWPE string to pull the linkages down, which rotates the tarsals toward the ground."),
      P("I studied control methods from papers and textbooks, reported hardware options at the lab's post-doc and graduate meetings, and ran tests and calculations on ideas like these:"),
      L([
        "Measuring torque: Hall-effect current sensing, or a low-side shunt with a custom op-amp amplifier. Or, more indirectly, compression load cells between the linkages and the tarsals to measure the force on the ground.",
        "Controlling torque: a low-side power MOSFET to limit current.",
        "Measuring position: tapping the servo's internal potentiometer, DC motors with quadrature encoders, or potentiometers in the tarsal hinge.",
        "Choosing a motor: settle the linkage design, decide the maximum tarsal force, work back through the linkage to the torque the motor needs, then find a motor whose torque-speed curve delivers it fast enough.",
      ]),
      I("assets/img/cassie-tarsal-ctrl.jpg", "A tarsal motor controller board I laid out: an ATtiny84 with an encoder port, a motor driver header and a connection to the Pi."),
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
      I(51, "The jig modeled in SolidWorks."),
      P("It combines several processes: 3D-printed Onyx, milled Delrin, lathed pins, and a lathe-centering nut."),
      I2([50, "The finished jig."], ["assets/img/mct-delrin.jpg", "A milled Delrin piece of the jig with a lathed pin."]),

      H("A stage for the parts"),
      P("I also designed the acetal stage subassembly that holds and rotates parts during a scan. A modular attachment on top lets parts of different heights sit at the center of the magnetic field."),
      I(52, "The stage subassembly (grey, right)."),

      H("Keeping it in resonance"),
      P("On the automation side, I worked on a PID controller that calibrates a variable capacitor at startup, so the circuit stays in series resonance even as the frequency changes and the dielectric degrades. I got the equipment running and experimented with input filtering and the software design."),
      P("Working around machinists taught me a lot of practical DfM and DfA for metals and machined parts, and how to choose materials for the job."),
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
      "A ball-and-beam style controller built from scratch: Onshape design, laser-cut and 3D-printed parts, and a hand-written PID loop in Arduino C++. Plus an I2C Wii Nunchuk driver.",
    links: [{ label: "Code on GitHub", url: "https://github.com/iwong29" }],
    story: [
      P("Control systems fascinated me, and I wanted a project that would force me to actually understand them. So I built a balance beam and set out to balance a ring in the middle of it, writing the PID controller myself with no libraries."),

      H("Building it"),
      P("I modeled the beam in Onshape. After tuning a variable studio to match the makerspace laser cutter's tolerances, I designed the rest of the parts as sketches to save time. The structure is laser cut, with 3D-printed parts like the servo tower."),
      I(34, "The beam modeled in Onshape."),
      P("An ultrasonic sensor measures where the ring is and an Arduino Uno drives a hobby servo to tilt the beam. The servo draws more current than the Arduino likes, so a Raspberry Pi supplies its power, with ceramic and electrolytic capacitors for bypass and decoupling."),
      I(36, "The finished beam."),

      H("Tuning"),
      P("A proportional controller alone couldn't settle the ring. Gravity is always accelerating it, so it overshoots again and again."),
      YT("7hNYVgui7ug", "Tuned P controller: poor results."),
      P("The system has no steady-state error, so it didn't need an integral term, and a PD controller worked best. The derivative term had to be aggressive to catch the ring before it overshot."),
      YT("GRMQzCFn_8Q", "Tuned PD controller with an aggressive D term: the best this hardware could do."),
      P("Even after a lot of tuning, it couldn't hold the ring dead center to within the sensor's resolution. I believe the limit is mechanical: the servo can't reverse direction fast enough under that torque."),

      H("Extra: a Wii Nunchuk driver"),
      P("For more practice with serial communication, I wrote a driver for a Wii Nunchuk, a simple I2C peripheral, that reads its buttons, joystick and accelerometer."),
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
      "A ride-on car adapted for a toddler with cerebral palsy: new 3D-printed dashboard, large switches, ultrasonic collision detection, and two custom PCBs linked by radio for a parent e-stop.",
    links: [{ label: "Firmware on GitHub", url: "https://github.com/iwong29" }],
    story: [
      P("Through my FRC team's outreach with the Loudoun Disabilities Service Board, I took on a toy ride-on car for a toddler with cerebral palsy. She couldn't use the foot pedal, and the small buttons on the dashboard needed fine motor control she didn't have. My job was to make the car something she could drive."),
      I2([9, "The original car and dashboard. The small buttons need fine motor control."], [10, "The new dashboard: bigger buttons, pilot lights, large toggle switches."]),
      P("It became my proudest, longest and most complex project. I worked on it from January to August 2023, alongside senior year, varsity sports and a full-time summer job, and most of that time went into teaching myself electronics from almost nothing."),

      H("A new dashboard"),
      P("The first step was a new dashboard with controls she could use. Before printing the real thing, I ran dimensional test prints to check the screw-hole positions. They weren't accurate, because a print's geometry changes how it shrinks as it cools, so I ended up having to test with a full-size dashboard."),
      I(15, "Dimensional test prints."),
      P("The dashboard prints in two halves, epoxied together and fastened with M5 screws. I ran a Von Mises stress analysis to find where impacts and forces on the front would concentrate stress."),
      I2([16, "The back of the dashboard."], [13, "Stress analysis of the panel."]),
      P("The final dashboard has large toggle switches, labels, a spot for the radio, a pilot light and the drive button. To keep screws from vibrating loose, I used nylon locknuts where I could and screwed straight into the PLA elsewhere instead of using heat-set inserts, which raises the running torque."),
      I(12, "The final dashboard design."),
      I2([11, "Right side of the finished panel."], [14, "Left side of the finished panel."]),

      H("Making PLA survive outside"),
      P("PLA was my only material option, which isn't ideal for something that lives outdoors. I printed several iterations to test joining methods, materials, screw-hole sizes and slicer settings. A single half of the dashboard took about a day and a half to print."),
      I(33, "Dashboard iterations."),
      P("I tuned the Cura settings for the smoothest finish I could get and smoothed the seam between the halves by ironing it with a soldering iron. Then every part got rubber sealant, UV-resistant gloss and heat-resistant spray."),
      I2([29, "Smoothing the finish."], [32, "Sealed and coated parts."]),

      H("Controls a toddler can use"),
      P("I added a stop button to the steering wheel by cutting a hole with a Dremel and fitting one of the JellyBean switches from my earlier project. An ultrasonic sensor on the front, in its own printed enclosure, stops the car before it hits anything."),
      I2([30, "A JellyBean stop button on the steering wheel."], [31, "The ultrasonic sensor enclosure."]),
      P("Looking back, the ultrasonic sensor should have had its own small microcontroller, so the main board could get an interrupt instead of polling a distance threshold."),

      H("Teaching myself electronics"),
      P("I first planned to replace the car's circuit board entirely, then decided to design a board that works alongside it. To understand what I was controlling, I drove the motors with my own L293D H-bridges and studied how voltage, speed, load torque and current relate."),
      I(19, "Driving the car's motors with my own H-bridges."),
      P("I tested anything I wasn't confident in before committing to a board, like the BJT circuits for the 12V pilot light and a flyback diode on the relay coil. For that I built a makeshift bench supply out of a buck converter and two 9V batteries."),
      I2([18, "Verifying circuits on the breadboard."], [17, "The improvised DC power supply."]),
      P("The drive controller runs on an ATmega328P, with a buck converter stepping the 12V battery down to 3.3V. It reads the drive button, stop button, emergency-stop radio and ultrasonic sensor and decides whether the car should move. The pedal switch circuit is rerouted to a relay on my board. To keep the firmware simple, the buttons and radio use pin-change interrupts, so only the ultrasonic sensor has to be polled."),
      I(21, "The drive controller schematic."),
      P("I spent about a month designing and redesigning the four-layer board (SIG/GND/GND/SIG), based on research and feedback from Reddit."),
      I2([20, "The drive controller board layout."], ["assets/img/gbg-drive-pcb-fab.jpg", "The fabricated drive controller board."]),

      H("A remote for the parents"),
      P("The parents needed a way to stop the car from a distance, so I built a radio remote. Both boards use an RFM69HCW radio to talk to each other."),
      I2([23, "The remote: power LED, power switch, e-stop switch and antenna."], [22, "Designed for assembly: everything installs from the back."]),
      P("I put a lot of thought into assembly. Every component goes in from the back compartment so nothing can be pulled out from outside, and the antenna hole is tapered so the antenna exits from inside but can't slip through."),
      I(26, "Inside the finished remote."),
      P("The remote board is a simple two-layer design (PWR/GND). Three AA batteries feed an LDO regulator for 3.3V, and an ATtiny84, programmed off-board, runs it."),
      I2([24, "The remote schematic."], [28, "The remote board layout."]),
      P("It was my first PCB assembly, soldered by hand. The LDO regulator was tiny, and it took a few rounds with a multimeter to get the board working."),
      I2([25, "Hand-soldering my first board."], [27, "First power-on."]),

      H("Handing it off"),
      P("I couldn't finish assembling and testing the drive controller before leaving for college, so I handed the project to a younger aspiring computer engineer and guided them through finishing it. Teaching someone what I'd learned turned out to be one of the best parts. This project and the JellyBean switch also contributed to the team's 2023 Rookie All-Star and Rookie Inspiration awards."),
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
      P("JellyBean switches are big, easy-to-press buttons that let students with cerebral palsy use computers. They're also expensive, so schools never had enough. Through my FRC team's outreach with the Loudoun Disabilities Service Board, I set out to make a version anyone could 3D print."),
      I(8, "The original JellyBean switch I reverse engineered."),
      H("Reverse engineering it"),
      P("I took apart how the original button works and rebuilt it in Onshape, then printed and tested prototypes until the new button matched the original's feel, travel and dimensions."),
      I2([6, "The printed switch, modeled in Onshape."], [5, "Exploded view: cap, plunger, tactile switch, switch mount, housing and base."]),
      I("assets/img/jellybean-printed.jpg", "The finished 3D-printed switch."),
      H("Getting it into classrooms"),
      P("A design only helps if people can build it, so I wrote manufacturing and assembly instructions and trained other students to make the buttons. The new switch works the same as the original for a small fraction of the cost, and the designs went out across the school system so special-needs classrooms could make their own."),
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
      "A multi-DoF robotic arm that picks up a rod and rotates it to a 'safe' angle to minimize torque on the motor shaft, with a pneumatic granular-jamming gripper and a torque load cell.",
    story: [
      P("My STEM magnet high school required two years of independent research. I chose to build a robotic arm that could pick up a rod and rotate it to a 'safe' angle, minimizing the torque a heavy load puts on the motor shaft. I didn't know CAD, 3D printing or electronics when I started, so I taught myself all of it along the way."),
      H("The arm"),
      P("The central motor connects through a shaft coupler to a torque load cell, then to the gripper. The gripper is a granular jamming gripper: a bag of granules that flows around an object, then locks rigid when a vacuum pulls the air out. Pneumatically it's a Venturi vacuum, a solenoid valve and an air compressor."),
      I2([1, "The arm, load cell and jamming gripper."], ["assets/img/arm-overview.jpg", "The full setup, with the air compressor for the pneumatics."]),
      I2([4, "The mount and gripper, designed in Onshape."], [3, "Calibrating the torque load cell."]),
      P("I calibrated the load cell in both directions to account for hysteresis, checking readings with both the Arduino and a multimeter."),
      H("The electronics"),
      P("An Arduino runs everything, with two L298N motor drivers and a load cell amplifier. The gripper kept leaking, so I switched to a vacuum pump driven by a relay module I built myself."),
      I("assets/img/arm-relay.jpg", "The relay module I built to drive the vacuum pump."),
      I(2, "The electronics."),
      H("What I took from it"),
      P("I didn't finish the arm, mostly because of hardware problems and running out of time. I kept working on it over winter and summer breaks for a while before discontinuing it. Many of those problems make sense to me now, like motor driver current limits and sealing a pneumatic system, and they taught me a lot of best practices the hard way."),
    ],
  },
  {
    slug: "cat-feeder-power-board",
    title: "Smart Cat Feeder Power Board",
    org: "Personal project · mentoring a friend",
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
    slug: "wind-turbine-mppt",
    draft: true, // in progress: hidden from the public Beta Portfolio until it's ready
    title: "Wind Turbine with MPPT Control",
    org: "Personal project",
    date: "2026",
    status: "In progress",
    tags: ["Mechanical", "Embedded & Software", "Controls", "Integration"],
    cover: "assets/img/wind-turbine-build.jpg",
    summary: "A small wind turbine with maximum power point tracking control. Details coming soon.",
    story: [
      I("assets/img/wind-turbine-build.jpg", "Early hardware on the extrusion frame."),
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
      P("The ceiling of the frame started to bend under the weight of all the storage on top, so I added 2x2 stiffeners underneath it."),
      I("assets/img/workbench.jpg", "The finished workbench, in use."),
      I("assets/img/workbench-5-now.jpg", "The workbench today."),
      P("For soldering, I added an arm with a fan to clear the fumes. Its joints hold their position by screw friction, so I can swing it where I need it. It's not great, but it works for now."),
      I("assets/img/workbench-fan-arm.jpg", "The screw-friction adjustable fan arm."),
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
  { title: "Spotify Controller", org: "Personal project", date: "2026", tags: ["Electronics", "Embedded & Software"], links: [{ label: "Code on GitHub", url: "https://github.com/IWong29/spotify-controller" }], text: "Details coming soon." },
  { title: "Dual-Sided Incremental Forming Gantry", org: "Research · Advanced Manufacturing Pilot Facility", date: "2025", tags: ["Mechanical", "Manufacturing"], text: "Details coming soon." },
];
