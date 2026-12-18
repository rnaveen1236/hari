/* All site content lives here. Edit text, add image paths, and the pages update.
   images: add files to assets/projects/ and list them, e.g. ["assets/projects/quadruped-1.jpg"] */
window.SITE = {
  name: "Hariharasudhan",
  email: "hariharan6447@gmail.com",
  // paste your full profile URLs here; empty ones link to the site's home page
  linkedin: "",  // e.g. "https://www.linkedin.com/in/your-handle"
  instagram: "", // e.g. "https://www.instagram.com/your-handle"
  github: "",    // e.g. "https://github.com/your-handle"
  resume: "assets/Hariharasudhan-Resume.pdf",
  location: "Theni, Tamil Nadu"
};

window.SKILLS = [
  { t: "Mechanical design", items: ["3D CAD modelling", "Assembly design", "Engineering drawings", "Mechanism design", "DFM / DFA", "Tolerance analysis", "Material selection", "Structural calculations"] },
  { t: "CAD tools", items: ["SolidWorks", "Fusion 360", "NX CAD", "AutoCAD", "Solid Edge", "ANSYS structural"] },
  { t: "Engineering and analysis", items: ["Mechanical calculations", "Structural analysis", "Prototype development", "Testing", "Validation", "Design optimisation"] },
  { t: "Robotics and mechatronics", items: ["Inverse kinematics", "Servo motion control", "Mechanical–electronic integration", "Mechanism development", "Robotics prototyping", "Microcontroller programming"] }
];

window.WORKFLOW = [
  ["Understand the problem", "Users, constraints, environment and what success looks like."],
  ["Research and concepts", "Existing solutions, mechanisms and rough sketches of options."],
  ["CAD design", "Parametric parts, assemblies and drawings ready to build."],
  ["Engineering analysis", "Loads, stresses, tolerances, torque and weight budgets."],
  ["Prototype", "3D prints, sheet metal and off-the-shelf parts assembled fast."],
  ["Test and validate", "Fit, function and durability checked against requirements."],
  ["Improve", "Feed what testing showed back into the next revision."]
];

window.EXPERIENCE = [
  { role: "Product Design Engineer", org: "Forge Innovation & Ventures", when: "Jan 2026 – Present", type: "Full-time",
    points: ["Leading product design and embedded / IoT development from concept to deployment.", "Working with embedded and electronics teams on integration and prototypes."] },
  { role: "Graduate Engineering Trainee", org: "Forge Innovation & Ventures", when: "Sep 2024 – Mar 2025", type: "Full-time",
    points: ["Supported mechanical–electronic product development and prototype integration."] },
  { role: "New Product Development – QC", org: "UE Press Tools", when: "Jul 2024 – Aug 2024", type: "Internship",
    points: ["Precision inspection of sheet-metal components with standard measuring instruments.", "Learnt blanking, bending, forming and punching on progressive and semi-progressive press tools.", "Supported dimensional verification during new product development trials."] },
  { role: "Innovation Engineer", org: "Forge Innovation & Ventures", when: "Feb 2024 – Jun 2024", type: "Internship",
    points: ["Worked on a UAV disaster-response project with machine-learning human detection.", "Payload release analysis, propulsion calculations and dataset labelling."] }
];

/* Project write-ups are drafted from the resume. Replace with your own details and real numbers. */
window.PROJECTS = [
  { id: "quadruped", model: "quadruped", title: "Quadruped Robot", sub: "3-DOF per leg", org: "Forge Innovation & Ventures",
    tags: ["Inverse kinematics", "Servo control", "Mechanism design"],
    blurb: "A four-legged walking robot with three servo-driven joints per leg, custom leg assemblies and IK-based gait control.",
    overview: "Design and build a small quadruped that can stand, balance and walk using twelve servo-actuated joints, with the mechanical legs and the motion software developed together.",
    problem: ["Each leg needs hip yaw, hip pitch and knee pitch to place the foot anywhere in its workspace.", "Legs must be stiff and light so small servos can carry the body.", "Gait must keep the body stable while feet lift and land."],
    approach: "Leg geometry was set first (coxa, femur and tibia lengths) so the foot workspace covered the planned stride. Inverse kinematics was then derived for that geometry, turning a desired foot position into three joint angles.",
    cad: "Custom leg links and servo brackets were modelled as one assembly to check range of motion, clearances at full joint travel and servo horn alignment.",
    analysis: "Closed-form inverse kinematics for a 3-DOF leg: hip yaw from the foot's top-view angle, then femur and tibia angles from the law of cosines in the leg plane. Servo mapping converts these to pulse widths with per-joint offsets.",
    proto: "Microcontroller-based motion control drives all twelve servos. Gait patterns and stability logic were tuned on the assembled robot.",
    challenges: [["Servo zero positions differ part to part", "Per-joint calibration offsets in the servo mapping table."], ["Body sways during walking", "Gait timing adjusted so supporting feet keep the centre of mass inside the support area."]],
    outcome: "A working quadruped that walks with a coordinated gait from IK-computed foot trajectories.", images: [] },

  { id: "trinano", model: "trinano", title: "TriNano", sub: "Solar panel nano-coating bot", org: "Forge Innovation & Ventures · client: Trinano",
    tags: ["Aluminium frame", "Sheet metal", "BoM"],
    blurb: "A robot that travels across solar panels applying a nano-film coating, built on a lightweight aluminium frame.",
    overview: "Develop the mechanical platform for a bot that moves along solar panel rows and applies a nano-film coating evenly.",
    problem: ["The frame must be light enough to sit on panels without damage.", "Weight must be balanced so the drive keeps traction on an inclined surface.", "The coating mechanism needs rigid, adjustable mounting."],
    approach: "An aluminium extrusion frame was chosen for its weight and ease of modification, with sheet-metal brackets for motors, rollers and the coating unit.",
    cad: "Frame, drive layout and brackets were modelled as a full assembly, with sheet-metal parts designed for bending and flat-pattern manufacture.",
    analysis: "Material selection and mechanical design calculations for the frame and drive layout, with attention to weight distribution across the wheels.",
    proto: "Components were selected and a Bill of Materials prepared. Supported integration of the coating mechanism for nano-film application.",
    challenges: [["Keeping the bot light on fragile panels", "Aluminium frame with load spread over the contact points."], ["Mounting a coating unit that needs adjusting", "Slotted sheet-metal brackets for height and angle setting."]],
    outcome: "A complete mechanical design and BoM for the coating bot platform.", images: [] },

  { id: "grasscutter", model: "grasscutter", title: "Grass Cutter", sub: "Reverse engineering and mechanical design", org: "GCE Tirunelveli",
    tags: ["Reverse engineering", "SolidWorks", "Sheet metal"],
    blurb: "A grass cutter reverse engineered part by part, with the trolley structure redesigned in SolidWorks.",
    overview: "Study an existing grass cutter, capture its complete mechanical system and assembly sequence, and redesign the trolley structure.",
    problem: ["Understand how every part is made and assembled.", "Trolley must carry the motor and blade unit and take operating loads.", "Parts should be practical to fabricate from sheet metal."],
    approach: "The machine was taken apart and measured; each part and the assembly workflow were documented before redesigning the structure.",
    cad: "The full trolley structure was modelled in SolidWorks as a parametric assembly.",
    analysis: "Structural load calculations on the trolley and a study of the cutting mechanism.",
    proto: "Fabrication was planned using sheet-metal bending and forming principles.",
    challenges: [["Measuring complex parts accurately", "Systematic teardown with dimensioned sketches for every part."], ["Making the redesign buildable", "Bend radii and flat patterns planned for available sheet-metal tooling."]],
    outcome: "A complete CAD model of the trolley and documented assembly workflow.", images: [] },

  { id: "uav", model: "uav", title: "UAV for Disaster Management", sub: "Payload drop with ML human detection", org: "Forge Innovation & Ventures",
    tags: ["Propulsion calcs", "Payload release", "Machine learning"],
    blurb: "A drone that finds people in disaster zones using on-board human detection and delivers supplies with a release mechanism.",
    overview: "Support a UAV built for disaster response: locate people from the air and drop emergency payloads.",
    problem: ["The drone must lift its own weight plus payload with enough thrust margin.", "The payload release must be reliable and simple.", "People must be detected automatically from aerial images."],
    approach: "Payload delivery and release systems were analysed alongside thrust and weight budgets, while a human-detection model was trained in parallel.",
    cad: "Payload holder and release mechanism layouts were studied against the airframe.",
    analysis: "Thrust, weight and propulsion calculations to check the thrust-to-weight ratio with payload.",
    proto: "Labelled the training dataset, supported model training and helped integrate ML human detection into the UAV system.",
    challenges: [["Payload adds weight and shifts balance", "Release mechanism mounted near the centre of mass under the frame."], ["Detection needs good training data", "Hand-labelled aerial images of people for training."]],
    outcome: "A UAV system integrating propulsion sizing, payload release and on-board human detection.", images: [] },

  { id: "rover", model: "rover", title: "Autonomous Automobile Robot", sub: "Sensor-based navigation", org: "Forge Innovation & Ventures",
    tags: ["Autonomous navigation", "Motor drivers", "Testing"],
    blurb: "A wheeled robot that navigates on its own with sensors, embedded motor control and obstacle handling.",
    overview: "Build a mobile robot that moves autonomously and avoids obstacles.",
    problem: ["Sensors must see obstacles in the direction of travel.", "Motors need controlled speed and direction.", "The layout must keep the robot stable."],
    approach: "Navigation mechanism and sensor placement were designed together with the chassis layout.",
    cad: "Mechanical and electronics layout planned on a two-deck chassis for stable mobility.",
    analysis: "Weight placement kept low and central; drive and sensor positions checked for coverage.",
    proto: "Embedded motor-driver control logic developed, then functional validation and obstacle-handling tests run.",
    challenges: [["Blind spots near the front corners", "Sensor placement adjusted for wider coverage."], ["Wiring and stability", "Electronics on a separate upper deck with batteries low."]],
    outcome: "A robot that navigates and handles obstacles in functional tests.", images: [] },

  { id: "hearsight", model: "hearsight", title: "Hear Sight", sub: "Assistive vision device", org: "Forge Innovation & Ventures",
    tags: ["Wearable enclosure", "Ergonomics", "Integration"],
    blurb: "A spectacle-mounted device for people with low vision, with sensors, electronics and power packed into a compact enclosure.",
    overview: "Design the hardware enclosure for an assistive device worn on spectacles.",
    problem: ["Everything must fit in a small, light enclosure on the frame.", "Heat-producing parts need spacing.", "It must be comfortable to wear for long periods."],
    approach: "Component placement was studied first to find the smallest workable package, then the enclosure was shaped around it.",
    cad: "Spectacle-mounted enclosure designed for compact integration of sensors, electronics and power modules.",
    analysis: "Component placement, thermal spacing and ergonomic fit.",
    proto: "Worked on system integration of the sensors, electronics and power modules.",
    challenges: [["Small space with many parts", "Stacked layout with planned thermal gaps."], ["Weight on one side of the face", "Enclosure shaped to sit close to the temple."]],
    outcome: "A compact wearable enclosure integrating the full electronics stack.", images: [] },

  { id: "buckle", model: "buckle", title: "Smart Buckle", sub: "Product enclosure design", org: "Forge Innovation & Ventures · client: Ask Abhi Technology",
    tags: ["DFM / DFA", "Tolerance stack-up", "Enclosure"],
    blurb: "An electronic belt-buckle enclosure designed for manufacture and assembly, with tolerance stack-up and fit validation.",
    overview: "Design the enclosure for a smart buckle that holds electronics while looking and working like a buckle.",
    problem: ["PCB and battery must fit inside a slim buckle shape.", "The shell must be easy to mould and assemble.", "Parts must fit together across manufacturing tolerances."],
    approach: "The enclosure was designed with DFM/DFA rules from the start, around the placed components.",
    cad: "Two-part shell with component placement, fit features and optimised geometry for ergonomics and compact integration.",
    analysis: "Tolerance stack-up across the shell, PCB and fasteners, with fit validation.",
    proto: "Geometry refined for comfort and compactness through fit checks.",
    challenges: [["Thin walls in a slim product", "Wall thickness and ribs set for moulding."], ["Parts not fitting at tolerance limits", "Stack-up analysis to set clearances."]],
    outcome: "A manufacturable buckle enclosure validated for fit.", images: [] }
];

/* Beyond engineering: clicking a card opens a gallery of its works.
   Put photos in assets/beyond/ and list them, e.g.
   works: [{ src: "assets/beyond/sketch-1.jpg", caption: "Pencil study of a gearbox" }] */
window.BEYOND = [
  { t: "Drawing and freehand sketching", d: "Pencil studies of objects, mechanisms and people.", art: "pencil", works: [] },
  { t: "Crafting and DIY", d: "Making things at home from paper, wood and whatever is around.", art: "craft", works: [] },
  { t: "Photography", d: "Light, texture and small details, mostly on a phone camera.", art: "camera", works: [] },
  { t: "Concept visualisation", d: "Turning a vague idea into quick sketches before any CAD.", art: "bulb", works: [] },
  { t: "Model making and fabrication", d: "Small physical models to feel scale and form.", art: "model", works: [] },
  { t: "Form and aesthetics", d: "Exploring shapes, curves and proportions in products.", art: "form", works: [] }
];

/* Blog posts. Newest first. Drafted from the resume: rewrite them in your own words.
   In body: "## " starts a heading, "- " starts a bullet, anything else is a paragraph. */
window.POSTS = [
  { id: "quadruped-ik", title: "Teaching a quadruped to walk: inverse kinematics for a 3-DOF leg", date: "2026-11-20",
    tags: ["Robotics", "Kinematics"],
    summary: "How a desired foot position becomes three servo angles, and why leg geometry has to come before the maths.",
    body: [
      "Each leg of the quadruped has three joints: hip yaw, hip pitch and knee pitch. To walk, the controller decides where each foot should be, and inverse kinematics turns that position into joint angles.",
      "## Geometry first",
      "Before writing any code I fixed the coxa, femur and tibia lengths so the foot's reachable workspace covered the stride I wanted. Changing link lengths later means re-deriving everything, so this step is worth slowing down for.",
      "## The maths in two steps",
      "- Hip yaw comes from the foot's angle seen from above.",
      "- Femur and tibia angles come from the law of cosines in the plane of the leg.",
      "## From angles to servos",
      "Every servo has a slightly different zero. A small calibration table of per-joint offsets made the difference between a robot that limps and one that walks straight."
    ] },
  { id: "tolerance-stackup", title: "Why the parts didn't fit: a short guide to tolerance stack-up", date: "2026-10-08",
    tags: ["DFM / DFA", "Enclosures"],
    summary: "Small dimensional variations add up. A simple stack-up on a slim enclosure shows where clearance really goes.",
    body: [
      "On the smart buckle enclosure, the shell, PCB and fasteners each had their own tolerance. Individually they were tiny. Together they decided whether the product closed.",
      "## Add up the chain",
      "List every dimension between the two surfaces that must clear, with its tolerance. The worst case is the sum; a statistical estimate is usually smaller but needs more parts in the chain to be reliable.",
      "## Design for the result",
      "- Set clearances from the stack-up, not from gut feel.",
      "- Put adjustment where it is cheap, such as slots or ribs you can trim.",
      "- Check wall thickness and ribs for moulding at the same time."
    ] },
  { id: "press-shop-lessons", title: "What a press-tool shop floor taught a CAD engineer", date: "2026-09-02",
    tags: ["Manufacturing", "Sheet metal"],
    summary: "Blanking, bending and inspection up close changed how I draw sheet-metal parts.",
    body: [
      "During my internship at a press-tool shop I inspected sheet-metal parts during new product trials and watched progressive tools blank, bend, form and punch them.",
      "## Lessons I carry into CAD",
      "- A bend radius on a drawing is a promise the tool has to keep.",
      "- Holes too close to a bend distort. Leave room.",
      "- Every dimension you call out is one someone has to measure. Call out what matters."
    ] }
];
