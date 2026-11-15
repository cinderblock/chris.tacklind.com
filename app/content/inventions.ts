// Patents that name Chris Tacklind as an inventor, with one drawing each
// (public/inventions/: line art stored as an alpha mask, so it takes the
// theme's ink color).
//
// Source: the TWILL site's app/content/inventions.ts (TWILL-Tech/website at
// 28599ba), filtered to patents whose inventor list includes Chris (checked on
// Google Patents, 2026-11-15). Titles and abstracts are the patents' own
// words, from Google Patents; for two granted EP patents whose page shows no
// abstract, the abstract is the published application's (A1).

export type Invention = {
  /** Publication number, e.g. "US4490728A". */
  id: string;
  title: string;
  /** Priority year. */
  year: number;
  /** Who owns the patent (often the client it was invented for). */
  assignee: string;
  /** Every named inventor, as printed on the patent. */
  inventors: string[];
  /** The patent's abstract. */
  summary: string;
  /** Drawing: an alpha-mask PNG. */
  image: string;
  width: number;
  height: number;
  url: string;
  /** A project page on twilltech.com that tells the rest of the story. */
  project?: string;
};

export const INVENTIONS: Invention[] = [
  {
    id: "US4490728A",
    title: "Thermal ink jet printer",
    year: 1981,
    assignee: "Hewlett-Packard Company",
    inventors: [
      "John L. Vaught",
      "Frank L. Cloutier",
      "David K. Donald",
      "John D. Meyer",
      "Christopher A. Tacklind",
      "Howard H. Taub",
    ],
    summary:
      "A thermal ink jet printer is disclosed in which ink droplets are ejected from an orifice by the explosive formation of a vapor bubble within the ink supply due to the application of a two part electrical pulse to a resistor within the ink supply. The electrical pulse comprises a precurser pulse and a nucleation pulse; the precurser pulse preheats the ink in the vicinity of the resistor to a temperature below the boiling temperature of the ink so as to preheat the ink while avoiding vapor bubble nucleation within the ink supply and the subsequently occuring nucleation pulse very quickly heats the resistor to near the superheat limit of the ink.",
    image: "/inventions/US4490728A.png",
    width: 789,
    height: 900,
    url: "https://patents.google.com/patent/US4490728A/en",
  },
  {
    id: "EP0103943A2",
    title:
      "Method and apparatus for eliminating the effects of acoustic cross-talk in thermal ink jet printer",
    year: 1982,
    assignee: "Hewlett-Packard Company",
    inventors: ["Christopher A. Tacklind"],
    summary:
      "A side-shooting thermal ink jet printer is provided with a control circuit for permitting the ejection of ink droplets from printhead orifices at only certain times after the ejection of ink droplets from other orifices in the printhead so that crosstalk between orifices through the ink supply does not degrade the quality of the subsequently ejected ink droplets. A test circuit is provided for determining the optimum multiplex periods between ejection of ink droplets from adjacent orifices.",
    image: "/inventions/EP0103943A2.png",
    width: 900,
    height: 493,
    url: "https://patents.google.com/patent/EP0103943A2/en",
  },
  {
    id: "EP0124190B1",
    title:
      "Method of generating an n-tone gray scale with a thermal ink jet printer, and apparatus therefor",
    year: 1983,
    assignee: "Hewlett-Packard Company",
    inventors: ["Christopher A. Tacklind"],
    summary:
      "A thermal ink jet printer emits discrete drops of a variable volume in order to create a printed gray scale. The individual droplets within a packet of pulses merge in flight to create a single drop whose volume depends upon the number of pulses in the packet.",
    image: "/inventions/EP0124190B1.png",
    width: 655,
    height: 900,
    url: "https://patents.google.com/patent/EP0124190B1/en",
  },
  {
    id: "US4667959A",
    title: "Apparatus for storing and selecting cards",
    year: 1985,
    assignee: "Churkendoose, Incorporated",
    inventors: [
      "Arthur M. Pfeiffer",
      "Christopher A. Tacklind",
      "Michael D. Haas",
      "James M. Zeiszler",
    ],
    summary:
      "A card apparatus having a card hopper adapted to hold from one to at least 104 cards, a card carousel having slots for holding cards, an injector for sequentially loading cards from the hopper into the carousel, output ports, ejectors for delivering cards from the carousel to any one of the output ports, and a control board and sensors, all housed in a housing. The apparatus is also capable of communicating with selectors which are adjustable for making card selections. The injector has three rollers driven by a motor via a worm gear. A spring loaded lever keeps cards in the hopper pressed against the first roller. The ejectors are pivotally mounted to the base of the housing beneath the carousel and comprise a roller driven by a motor via gears and a centripetal clutch. A control board keeps track of the identity of cards in each slot, card selections, and the carousel position. Cards may be ordinary playing cards or other cards with bar codes added for card identification by the apparatus.",
    image: "/inventions/US4667959A.png",
    width: 617,
    height: 900,
    url: "https://patents.google.com/patent/US4667959A/en",
  },
  {
    id: "US5342304A",
    title: "Inflation device for dilatation catheters",
    year: 1990,
    assignee: "Advanced Cardiovascular Systems, Inc.",
    inventors: ["Christopher A. Tacklind", "Vae E. Sun", "Nelson S. Au"],
    summary:
      "An apparatus for inflating and deflating a balloon on a dilatation catheter in order to perform an angioplasty procedure therewith. The inflation/deflation apparatus has an elongated housing with a piston disposed within a bore within the housing and a threaded piston rod connected to the piston. A threaded split collar or nut is disposed about and engaged with the threaded piston which allows the piston rod to be rotated about its axis in order to move the piston longitudinally in small increments within the bore of the housing. Flexible arms are connected to each half of the split collar or nut which when moved away from the piston rod, disengage the split collar or nut from the piston rod and allow longitudinal movement of the piston within the bore by pushing on the piston rod.",
    image: "/inventions/US5342304A.png",
    width: 605,
    height: 900,
    url: "https://patents.google.com/patent/US5342304A/en",
  },
  {
    id: "US5230289A",
    title: "Keyboard support assembly",
    year: 1991,
    assignee: "Steelcase Inc.",
    inventors: [
      "William R. George",
      "Wade D. McNary",
      "Chris Tacklind",
      "Rickson Sun",
    ],
    summary:
      "An articulated, manually adjustable keyboard support apparatus including an elongated, transverse support member, first and second arms pivoted to the support member and a keyboard platform or tray subassembly joined to lower ends of the arms. The transverse support member is joined to a beam by a first vertical hinge. The beam is pivoted to a slide by a second vertical hinge. The slide is received in a track. Springs counterbalance the weight of a keyboard positioned on the platform subassembly. A palm rest subassembly is adjustably mounted on the platform subassembly.",
    image: "/inventions/US5230289A.png",
    width: 613,
    height: 900,
    url: "https://patents.google.com/patent/US5230289A/en",
  },
  {
    id: "US5437290A",
    title: "System and method for monitoring intraluminal device position",
    year: 1991,
    assignee: "Board Of Trustees Of The Leland Stanford Jr. University",
    inventors: ["Ann F. Bolger", "Chris Tacklind"],
    summary:
      "The penetration depth of an intraluminal device, such as a transesophageal probe or a vascular catheter, is monitored by totalizing incremental advancement and withdrawal of the device over time. For a first embodiment, the devices are provided with axially spaced-apart markings along at least a portion of their lengths. The penetration depth of such intraluminal devices into a body lumen is monitored by detecting passage of the markings past a fixed location relative to the body lumen. Usually, the markings will be optically detected in a manner which permits forward and retrograde motion to be distinguished. Thus, the net totalization of the markers will correspond to the actual penetration distance in real time. In an alternate embodiment, the incremental advancement and withdrawal may be followed by use of a contact roller. In either case, the distance can be displayed by itself or in combination with a real time image, with the distance and image optionally being recorded.",
    image: "/inventions/US5437290A.png",
    width: 655,
    height: 900,
    url: "https://patents.google.com/patent/US5437290A/en",
  },
  {
    id: "US5732709A",
    title: "System for monitoring and reporting medical measurements",
    year: 1994,
    assignee: "Enact Health Management Systems",
    inventors: [
      "Christopher A. Tacklind",
      "Matthew H. Sanders",
      "Geoffrey B. Walne",
    ],
    summary:
      "A system for monitoring and reporting medical information includes a stand-alone monitor for storing data records comprising measured values and time stamps and for transmitting the records to a remote reporting unit over a communication system. The remote reporting unit includes a relational data base that is updated when records are down-loaded from the monitor; a report generator for generating chronological graphs of the measured values for a particular patient; and a report transmitting unit for transmitting reports to a requesting health care provider.",
    image: "/inventions/US5732709A.png",
    width: 525,
    height: 900,
    url: "https://patents.google.com/patent/US5732709A/en",
  },
  {
    id: "US6625895B2",
    title: "Servo-controlled automatic level and plumb tool",
    year: 2001,
    assignee: "Toolz, Ltd.",
    inventors: ["Christopher A. Tacklind", "Zinovy Dolgonosov"],
    summary:
      'A method and apparatus for leveling at least one output light beam in a construction tool. One embodiment of the apparatus includes a laser optical assembly for producing output light beams that define plumb, level, and right angle beams for use in construction applications. The optical assembly is mounted on an optical platform which permits tilting about "slip-stick" joints that define two perpendicular axes of rotation. Such joints allow the optical platform to change its angle of tilt in response to an applied torque and to maintain the changed angle of tilt until further torque is applied. Also, the "slip-stick" mechanism prevents substantial movement or oscillation of the optical platform in the absence of the applied torque. The embodiment further includes a sensor element for determining whether the output beams are level. In the event the output beams are not level, control circuitry of the embodiment activates a driving element to controllably apply torque to the optical platform thereby tilting the optical platform until the output beams are leveled.',
    image: "/inventions/US6625895B2.png",
    width: 900,
    height: 775,
    url: "https://patents.google.com/patent/US6625895B2/en",
  },
  {
    id: "US6848188B2",
    title: "Laser alignment device providing multiple references",
    year: 2001,
    assignee: "Toolz, Ltd.",
    inventors: [
      "Christopher A. Tacklind",
      "Aragon Burlingham",
      "Jonathan Carver",
      "Thomas Zimmerman",
      "Wolfgang Ott",
    ],
    summary:
      "A laser alignment device provides horizontal and vertical reference planes, lines, and points. The alignment device includes a pendulum assembly that supports a laser beam source assembly, two reflectors, and two motors. The laser beam source directs beams onto the reflectors—producing a horizontal reference beam and a vertical reference beam. Each reflector is rotated by one of the motors. Continuous rotation generates a reference plane; dithering generates a reference line, and no movement results in a reference point. The pendulum assembly includes a coarse pendulum that supports a fine pendulum, as well as the rotating motors and beam reflectors. The coarse pendulum roughly levels the alignment device. The fine pendulum supports the laser beam source assembly and brings the alignment device to a level position. The laser alignment device also includes a motor control system that enables users to accurately position the device's references.",
    image: "/inventions/US6848188B2.png",
    width: 900,
    height: 894,
    url: "https://patents.google.com/patent/US6848188B2/en",
  },
  {
    id: "US7604208B2",
    title: "Height adjustable, platform leveling multi-pod",
    year: 2003,
    assignee: "Robert Bosch Company Limited",
    inventors: ["Christopher A. Tacklind"],
    summary:
      "An apparatus including a platform having a surface secured to at least one leg, and leveling apparatus secured to the platform providing an indication of level about at least two axes. A method of positioning the apparatus includes the steps of positioning an end point of a first leg on a fiduciary point; setting a height of a mounting platform by extending said first leg; positioning an end point of a second leg to engage a surface; leveling the mounting platform on a first axis; positioning an end point of a third leg to engage said surface; leveling the mounting platform on a second axis; and re-positioning said first leg so that said end point is in a desired position.",
    image: "/inventions/US7604208B2.png",
    width: 369,
    height: 900,
    url: "https://patents.google.com/patent/US7604208B2/en",
  },
  {
    id: "US20050249636A1",
    title: "Bubble valve for sorting of cells and the like",
    year: 2004,
    assignee: "Chris and Cameron Tacklind",
    inventors: ["Christopher Tacklind", "Cameron Tacklind"],
    summary:
      "A method and apparatus are presented for a microscopic valve. The valve is electronically activated. Sensors for detecting objects in the flow may be external or formed in the channels of the valve. Many valves can be formed in parallel and in sequence on a single substrate. Multiple channels may feed each junction. Closure of the valve is accomplished by the formation of a vapor bubble or bubbles. Virtual walls may be formed by a sequence of bubbles. Logic and driver circuitry for producing bubbles may be external or included in the substrate. Such an array is ideally suited for sorting cells. Other materials in a suspension may also be sorted by a variety of criteria. A multi lumen output can produce a continuous distribution of cells or particles thus sorted.",
    image: "/inventions/US20050249636A1.png",
    width: 900,
    height: 660,
    url: "https://patents.google.com/patent/US20050249636A1/en",
  },
  {
    id: "US20050284801A1",
    title: "Suture bandage",
    year: 2004,
    assignee: "Chris Tacklind",
    inventors: ["Christopher Tacklind"],
    summary:
      "A method and apparatus are presented for a microscopic valve. The valve is electronically activated. Sensors for detecting objects in the flow may be external or formed in the channels of the valve. Many valves can be formed in parallel and in sequence on a single substrate. Multiple channels may feed each junction. Closure of the valve is accomplished by the formation of a vapor bubble or bubbles. Virtual walls may be formed by a sequence of bubbles. Logic and driver circuitry for producing bubbles may be external or included in the substrate. Such an array is ideally suited for sorting cells. Other materials in a suspension may also be sorted by a variety of criteria. A multi lumen output can produce a continuous distribution of cells or particles thus sorted.",
    image: "/inventions/US20050284801A1.png",
    width: 900,
    height: 780,
    url: "https://patents.google.com/patent/US20050284801A1/en",
  },
  {
    id: "US7568289B2",
    title: "Handheld optical distance measurement device",
    year: 2005,
    assignee: "Robert Bosch Company Limited",
    inventors: [
      "Aragon Burlingham",
      "Andrew Butler",
      "Calvin Chan",
      "Mark Della Bona",
      "Jeffery Fincher",
      "Daniel Hill",
      "Bob Lewis",
      "Chris Tacklind",
    ],
    summary:
      "A handheld measurement device of an embodiment of the invention includes a distance measurement engine and an angular position measurement engine. A controller controls the distance measurement engine and associates an elevation, azimuth position, or relative angular position from the angular position measurement engine with distance measurements taken from the elevation engine. In preferred operations, each point measured from a target under the control of a user is automatically associated with an elevation and/or azimuth position obtained from the angular position engine. Preferably, the controller determines a set of relative coordinates in space for a plurality of related target points. The controller may then calculate a variety of useful distances, areas, volumes, etc., regarding the plurality of target points.",
    image: "/inventions/US7568289B2.png",
    width: 900,
    height: 542,
    url: "https://patents.google.com/patent/US7568289B2/en",
  },
  {
    id: "US8261459B2",
    title: "Extendable edge reference tool",
    year: 2005,
    assignee: "D2M International Pty Ltd.",
    inventors: [
      "Edward Cooper",
      "Jeff Hayashida",
      "Andrew Butler",
      "David Titzler",
      "Brian Lamb",
      "John Johnston",
      "Christopher Tacklind",
    ],
    summary:
      "An extendable edge reference tool is disclosed. A first segment having a extending end and a receptacle end is provided. The receptacle end includes a coupling mechanism for joining a second segment using an over-center locking force to secure said second segment to said first segment. This tool provides for a useful continuous reference edge over extended distances through adjoining segments. Each segment is suitably compact to be easy stowed. The segments are useful individually. The segments can be joined to extend tool to lengths useful in common construction tasks.",
    image: "/inventions/US8261459B2.png",
    width: 900,
    height: 447,
    url: "https://patents.google.com/patent/US8261459B2/en",
  },
  {
    id: "US7204027B2",
    title:
      "Method and apparatus for determining reference levels and flatness of a surface",
    year: 2005,
    assignee: "Robotoolz, Ltd.",
    inventors: ["Christopher A. Tacklind"],
    summary:
      "A method and apparatus are presented for a laser tool used for direct indication of a level surface. This embodiment may also be used to transfer a level elevation from one level surface to a neighboring surface. The device may also be used to indicate the degree of flatness of a surface by direct observation. An alternative embodiment can provide a direct indication of plumb surfaces.",
    image: "/inventions/US7204027B2.png",
    width: 791,
    height: 900,
    url: "https://patents.google.com/patent/US7204027B2/en",
  },
  {
    id: "US20070071799A1",
    title: "Anchor point for affixing tubes and the like to skin",
    year: 2005,
    assignee: "Christopher Tacklind",
    inventors: ["Christopher Tacklind"],
    summary:
      "An Anchor Point is presented for anchoring a tube or the like to the body. The anchors are long lasting and improve patient mobility. In one embodiment the Anchor Point consists of two identical self adhesive flat components. At the proximal end, each Anchor Point component has an interrupted patch that adheres to the skin. A tab is provided from the center of each patch. At the distal end, the tabs wrap around the tube to be anchored. The tabs stick to each other and the tube leaving no adhesive exposed. Assembly may be by the patient, a practitioner, or may be factory assembled. Tension on the tube is transferred through the tab to the patch center. The forces on the patch are then substantially in shear and so the tension does not peel the patch free.",
    image: "/inventions/US20070071799A1.png",
    width: 900,
    height: 655,
    url: "https://patents.google.com/patent/US20070071799A1/en",
  },
  {
    id: "US7980875B2",
    title:
      "Aircraft electrical connector with differential engagement and operational retention forces",
    year: 2006,
    assignee: "Illinois Tool Works Inc.",
    inventors: [
      "Anatoly Gosis",
      "Scott Takayuki Koizumi",
      "Folkert Fred Koch",
      "Wolfgang Ott",
      "Christopher A. Tacklind",
    ],
    summary:
      "An aircraft electrical connector is provided with features to allow facile engagement with an aircraft and strong retention forces. The aircraft electrical system may include the aircraft electrical connector having a unique biasing mechanism and modular construction, wherein the biasing mechanism is configured to place differential forces onto mating electrical connectors from an aircraft. The biasing mechanism may be operatively coupled to a handle or trigger, which may be easily engageable by an operator. In one embodiment, an electrical connector may include a cam plate disposed between electrical connectors. The cam plate is configured to place differential forces on mating connectors inserted into the electrical connectors. In another embodiment, an electrical connector includes a moveable shaft that is disposed between electrical connectors. The shaft is configured to bias the position of the electrical connectors to place differential engagement and retention forces on mating connectors inserted into the electrical connectors.",
    image: "/inventions/US7980875B2.png",
    width: 900,
    height: 765,
    url: "https://patents.google.com/patent/US7980875B2/en",
  },
  {
    id: "US11583103B2",
    title: "Infant soothing device and method",
    year: 2006,
    assignee: "Richard Shane",
    inventors: ["Richard Shane", "Chris Tacklind"],
    summary:
      "A novel and improved device to assuage distressed infants by means of adjustable vertical motion combined with adjustable orientation. The motion is adjustable in terms of amplitude, frequency and time. The device allows the infants to be held face-inward or face-outward in the case of vertical orientation and prone or supine in the case of horizontal orientation.",
    image: "/inventions/US11583103B2.png",
    width: 900,
    height: 852,
    url: "https://patents.google.com/patent/US11583103B2/en",
  },
  {
    id: "US7537490B1",
    title: "Method and device for sharing signals from a portable media player",
    year: 2007,
    assignee: "Plantronics, Inc.",
    inventors: ["Dean A. Hovey", "Phil Johnson", "Chris Tacklind"],
    summary:
      "A device for sharing signals from a portable media player is disclosed. The device includes a headset, a media player connector, a cable connected to the headset and the media player connector, and a breakaway connector connected to the device for sharing signals.",
    image: "/inventions/US7537490B1.png",
    width: 369,
    height: 900,
    url: "https://patents.google.com/patent/US7537490B1/en",
  },
  {
    id: "US11155302B1",
    title: "Dynamically balanced in-line wheel vehicle",
    year: 2007,
    assignee: "Twill Tech, Inc.",
    inventors: [
      "Christopher Tacklind",
      "Cameron Tacklind",
      "Blake Tacklind",
      "Daniel Shaffer",
      "Nelson Au",
    ],
    summary:
      "A family of vehicles is presented which exploit dynamic controls to stabilize in-line two wheeled vehicles. The stabilization results in improved safety at high speeds and on uncooperative surfaces. Stabilization affords balance at zero speed without auxiliary support means. Transformational wheel base length affords high visibility at low speeds and low drag at high speeds. In wheel chair configurations transforming wheel base length allows navigation up and down stairs.",
    image: "/inventions/US11155302B1.png",
    width: 730,
    height: 632,
    url: "https://patents.google.com/patent/US11155302B1/en",
    project: "twill",
  },
  {
    id: "US10632642B2",
    title:
      "Table saw with table sensor for sensing characteristic of workpiece",
    year: 2008,
    assignee: "Power Tool Institute",
    inventors: [
      "Andy Butler",
      "Brian Lamb",
      "Chris Tacklind",
      "Clinton Lazzari",
      "Edward Cooper",
      "Eric Edward Schultz",
      "Frank Buhrmann",
      "John Gilbert",
      "David Titzler",
      "William Scott",
      "Peter Domeny",
    ],
    summary:
      "Various safety systems for power tools, and in particular table saws include detection systems for detecting a dangerous condition relative to a blade of the power tool, reaction systems for taking mitigation action in response to detection of a dangerous condition. The safety system may detect, prevent, and/or mitigate a dangerous condition associated with the power tool.",
    image: "/inventions/US10632642B2.png",
    width: 900,
    height: 557,
    url: "https://patents.google.com/patent/US10632642B2/en",
  },
  {
    id: "EP2517309B1",
    title: "System comprising an aircraft electrical connector",
    year: 2009,
    assignee: "Illinois Tool Works Inc.",
    inventors: [
      "Anatoly Gosis",
      "Scott Takayuki Koizumi",
      "Folkert Fred Koch",
      "Wolfgan Ott",
      "Christopher A. Tacklind",
    ],
    summary:
      "An aircraft powering system is provided which includes an aircraft electrical connector (100) is provided with features to allow facile engagement with an aircraft and strong retention forces. The aircraft powering system may include the aircraft electrical connector having a unique biasing mechanism (104) and modular construction, wherein the biasing mechanism is configured to place differential forces onto mating electrical connectors from an aircraft. The biasing mechanism may be operatively coupled to a handle (118) or trigger, which may be easily engageable by an operator.",
    image: "/inventions/EP2517309B1.png",
    width: 620,
    height: 900,
    url: "https://patents.google.com/patent/EP2517309B1/en",
  },
  {
    id: "US8739687B1",
    title: "Device for metering coffee brewing",
    year: 2011,
    assignee: "Shearwater Investment Company",
    inventors: ["Christopher Tacklind", "R Brooke Hanson"],
    summary:
      "A device for brewing coffee. The device includes a microprocessor, a user actuated controller for interfacing with the microprocessor, a tank for retaining water and a heating element for selectively heating the water. The device further includes a brewing basket for receipt of water from the tank, and a cone valve located in a dispersing end of the brewing basket. The microprocessor dictates a measured quantity of water to be delivered to the brewing basket in conjunction with a measured amount of ground coffee for brewing. In a preferred embodiment, a multichannel valve is employed together with a suitable pump for controlling fluid flow as dictated by the microprocessor.",
    image: "/inventions/US8739687B1.png",
    width: 900,
    height: 880,
    url: "https://patents.google.com/patent/US8739687B1/en",
  },
  {
    id: "US11179222B2",
    title: "Rapidly repositionable powered support arm",
    year: 2015,
    assignee: "Sonitrack Systems (now Zimmer Biomet)",
    inventors: ["Jeffrey SCHLOSSER", "Christopher A Tacklind"],
    summary:
      "A repositionable, lockable support arm assembly for surgical and other tools includes a base arm having a lower end and an upper end, a distal arm having a proximal end and a distal end, and a central joint, typically a rotational joint, directly or indirectly linking the upper end of the base arm to the proximal end of the distal arm. A lower joint, typically a spherical joint, is positioned at the lower end of the base arm, and an upper joint, also typically a spherical joint, is located at the distal end of the distal arm. A locking mechanism is coupled to the base arm at a location above the lower joint and is configured to simultaneously deliver locking forces to the lower joint, to the rotational joint, and to the upper joint. The kicking mechanism usually includes a powered, bilateral force generator for actuating the locking mechanism.",
    image: "/inventions/US11179222B2.png",
    width: 900,
    height: 582,
    url: "https://patents.google.com/patent/US11179222B2/en",
  },
  {
    id: "US9523634B1",
    title: "Centering holder for optical interrogation",
    year: 2015,
    assignee: "Trutag Technologies, Inc.",
    inventors: [
      "Sergey Etchin",
      "Timothy Learmonth",
      "Michael P. O'Neill",
      "Christopher Perrott",
      "David Shepherd",
      "Christopher Tacklind",
    ],
    summary:
      "A sample holder comprises a bottom and one or more arms. The bottom has an initial area for supporting a sample. The one or more arms actuate to move the sample in the initial area to a target area, wherein the one or more arms hold the sample.",
    image: "/inventions/US9523634B1.png",
    width: 789,
    height: 900,
    url: "https://patents.google.com/patent/US9523634B1/en",
  },
  {
    id: "EP3432804B1",
    title: "Wearable ultrasound system and method",
    year: 2016,
    assignee: "Isono Health, Inc.",
    inventors: [
      "Shadi Saberi",
      "Maryam ZIAEI",
      "Chris Tacklind",
      "Jeff SCHLOSSER",
    ],
    summary:
      "An ultrasound system including: a scanner module including a housing including a first fastener element, an ultrasound transducer, a rotational actuator, and an electronics module; and a positioner module including a second fastener element; operable between a first mode, wherein the first and second fastener elements cooperatively couple the scanner module to the positioner module, and a second mode, wherein the scanner module and positioner modules are separate. An ultrasound system including: a housing including a handle region and a membrane; an ultrasound transducer; a reservoir; a rotational actuator; and an electronics module.",
    image: "/inventions/EP3432804B1.png",
    width: 900,
    height: 801,
    url: "https://patents.google.com/patent/EP3432804B1/en",
  },
  {
    id: "US20180024558A1",
    title: "Two Wheel In-Line Robots",
    year: 2016,
    assignee: "Christopher Andrew Tacklind",
    inventors: ["Christopher Andrew Tacklind", "Cameron Tacklind"],
    summary:
      "A novel robotic platform is presented with the characteristics of only two wheels establishing a stable and unstable axis. Stability of the unstable axis is provided by controlling the steering while driving in the direction of the stable axis. Stability while stopped is provided by setting one or both of the wheels oblique to the stable axis and controlling the traction angle of the wheels. High control authority is thus provided while standing and while underway without sensitivity to the driving surface.",
    image: "/inventions/US20180024558A1.png",
    width: 900,
    height: 833,
    url: "https://patents.google.com/patent/US20180024558A1/en",
    project: "lastmile",
  },
  {
    id: "US20180120099A1",
    title: "Compact Laser Alignment Device and Method for Alignment",
    year: 2016,
    assignee: "Aaron Apple",
    inventors: ["Aaron Apple", "Christopher Andrew Tacklind"],
    summary:
      "A simple compact laser alignment tool used to align vehicle lifts, vehicle jacks, airplane engine lifts and the like. It projects an alignment image such as an “X” onto the surface to be lifted prior to lifting. It may be mounted in the lift or readily removed for use on a sequence of lift points.",
    image: "/inventions/US20180120099A1.png",
    width: 868,
    height: 900,
    url: "https://patents.google.com/patent/US20180120099A1/en",
  },
  {
    id: "US10609992B2",
    title:
      "Mobility devices having smart features and charging mounts for same",
    year: 2016,
    assignee: "Can Mobilities, Inc.",
    inventors: [
      "Ahmad AlSayed M. Alghazi",
      "Gadryn Higgs",
      "Osman Shawkat",
      "Muhammad Alenzy",
      "Chris Tacklind",
      "Abdullah Hejazi",
      "Jeffrey SCHLOSSER",
    ],
    summary:
      "Examples described herein include mobility devices that may include a variety of enhanced features. For example, mobility devices are described which may more accurately assess a fall of a user by determining if a user is in proximity to a portion of the mobility device after a fall of the mobility device is detected. Examples of wall mounted chargers for mobility devices are also described. Moreover, examples of mechanisms for detaching and attaching tips to mobility devices (e.g. canes) are described which may facilitate swapping of different tips for different situations.",
    image: "/inventions/US10609992B2.png",
    width: 900,
    height: 894,
    url: "https://patents.google.com/patent/US10609992B2/en",
    project: "can",
  },
  {
    id: "US20220258826A1",
    title: "Articulating, self-centering truck for personal mobility vehicles",
    year: 2018,
    assignee: "Trio Motors, Inc.",
    inventors: [
      "Paul M. Newby",
      "Stephen K. Kershner",
      "Michael Siu Wei Yim",
      "Chris Tacklind",
    ],
    summary:
      "One variation of a system includes: a cam block mounted to a deck of a scooter and defining cam lobes arranged about a pivot feature and cam heels between the set of cam lobes; a pivot block pivotably coupled to the pivot feature and defining followers riding over the cam lobes; a pair of wheel uprights locating a pair of wheel assemblies; a first lateral link extending between and coupled to the pair of wheel uprights and pivotably coupled to the pivot block; a second lateral link extending between and coupled to the pair of wheel uprights, vertically offset from the first lateral link, and coupled to the pivot block between pair of wheel uprights; and a spring element driving the followers of the pivot block into cam heels to bias the second lateral link toward a neutral position.",
    image: "/inventions/US20220258826A1.png",
    width: 703,
    height: 900,
    url: "https://patents.google.com/patent/US20220258826A1/en",
  },
  {
    id: "US11685303B2",
    title:
      "Berth apparatus and methods using physiological parameters for controlling berth motion to promote relaxation and to induce sleep",
    year: 2018,
    assignee: "Daniel R. Brettschneider",
    inventors: ["Thomas J. Currier", "Christopher A. Tacklind"],
    summary:
      "A berth apparatus and method for promoting relaxation and/or inducing sleep in a recumbent passenger occupying a berth belonging to the berth apparatus. The apparatus is mounted in a vehicle and has a secondary suspension with a vibration detection system and a motion management system. The berth may execute motion in all six degrees of freedom with at least the vertical degree of freedom being monitored for unwanted motion. The motion management system has a motion removing component for removing unwanted motion in at least the vertical degree of freedom, and it also has a motion adding component to add to the berth a desirable motion of low frequency and small amplitude in at least one degree of freedom based on a physiological parameter, e.g., the inhalation cycle of the recumbent passenger. The apparatus and method may further use a vibration transfer element to transfer motion in one degree of freedom, such as horizontal displacement, to another degree of freedom, such as roll.",
    image: "/inventions/US11685303B2.png",
    width: 721,
    height: 900,
    url: "https://patents.google.com/patent/US11685303B2/en",
  },
  {
    id: "US20220160991A1",
    title:
      "System and method for data collection, research, and proactive medical treatment",
    year: 2020,
    assignee: "8B Medical Llc",
    inventors: [
      "Meghan Barrier Craig",
      "Scott Andrew Forman",
      "Dean Alan Hovey",
      "Chris Augustine Luomanen",
      "Douglas Andrew Romney",
      "Cameron András Tacklind",
      "Christopher Andrew Tacklind",
      "Eric Robert Vicenti",
    ],
    summary:
      "A diagnostic tool can include a face mask, a casing, a plurality of sensors, and processing circuitry. The face mask can include an air-intake port, a first check valve integrated into the air-intake port, an air-exhaust port, and a second check valve integrated into the air-exhaust port. The casing can be coupled to the face mask having an air-intake chamber coupled to the air-intake port and an air-exhaust chamber coupled to the air-exhaust port. The processing circuitry can be communicatively coupled to the plurality of sensors. The processing circuitry can include computing logic for handling information detected by the plurality of sensors.",
    image: "/inventions/US20220160991A1.png",
    width: 900,
    height: 612,
    url: "https://patents.google.com/patent/US20220160991A1/en",
    project: "8b",
  },
  {
    id: "US20220007656A1",
    title: "System and method for preparing an edible multilayer food carrier",
    year: 2020,
    assignee: "Crunch Food, Inc.",
    inventors: [
      "DeWolf Emery",
      "Brogan Miller",
      "Christopher Tacklind",
      "Perry Anderson",
    ],
    summary:
      "One variation of a method for preparing a foodstuff includes: loading a first batter into a first cook chamber; inserting a first core insert into the first cook chamber to form a first thin-shell cavity of a first geometry; heating the first chamber to cook the first batter into a brittle edible shell of the first geometry; loading a second batter into a second cook chamber; inserting a second core insert into the second cook chamber to form a second thin-shell cavity approximating the first geometry; heating the second chamber to cook the second batter into a soft edible shell approximating the first geometry; applying a binding promoter to the soft edible shell; nesting the soft edible shell inside of the brittle edible shell to form a multilayer edible carrier; and loading a set of fillings into the multilayer edible carrier to complete a foodstuff.",
    image: "/inventions/US20220007656A1.png",
    width: 635,
    height: 900,
    url: "https://patents.google.com/patent/US20220007656A1/en",
  },
  {
    id: "US11820275B2",
    title:
      "Carrier platform with suspension mechanism for supporting a vibration-sensitive load on a vehicle",
    year: 2020,
    assignee: "Daniel R. Brettschneider",
    inventors: ["Thomas J. Currier", "Christopher A. Tacklind"],
    summary:
      "A carrier platform with a suspension mechanism and suspension methods for supporting a vibration-sensitive load including humans and sensitive objects or cargo in a vehicle such as a terrestrial vehicle, a marine vehicle or aircraft. The suspension mechanism deploys a set of linkage elements for accommodating linear motion of the carrier platform in a vertical linear degree of freedom (Z-axis) and in two horizontal linear degrees of freedom (X- and Y-axes). The suspension mechanism uses springs attached to the carrier platform for biasing it along the vertical linear degree of freedom. The suspension mechanism also has an active damping device with a set of motors to dampen vibrations experienced by the carrier platform in at least one translational degree of freedom.",
    image: "/inventions/US11820275B2.png",
    width: 900,
    height: 856,
    url: "https://patents.google.com/patent/US11820275B2/en",
  },
];
