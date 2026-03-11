export interface WordEntry {
  id: string;
  word: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  hint: string;
  definition: string;
  realWorldRelevance: string;
}

export const wordDatabase: WordEntry[] = [
  // ─── EASY (15 words) ───────────────────────────────────────────────────────
  {
    id: 'orbit',
    word: 'ORBIT',
    difficulty: 'Easy',
    hint: 'The curved path a satellite follows around Earth due to gravity.',
    definition: 'An orbit is the gravitationally curved trajectory of an object around a point in space, such as a satellite circling Earth. The balance between gravitational pull and the satellite\'s forward velocity keeps it in a stable path.',
    realWorldRelevance: 'Every satellite — from GPS to weather satellites — must be placed in a precise orbit to function correctly. Engineers calculate orbital parameters to ensure coverage, lifetime, and communication windows.'
  },
  {
    id: 'uplink',
    word: 'UPLINK',
    difficulty: 'Easy',
    hint: 'The signal path from a ground station UP to a satellite.',
    definition: 'An uplink is the radio frequency transmission from an Earth station (ground station) to a satellite. It carries commands, data, or broadcast content to be relayed or processed by the satellite.',
    realWorldRelevance: 'TV broadcasters use uplinks to send programming to geostationary satellites, which then rebroadcast the signal to millions of homes. Uplink frequency is typically higher than downlink to reduce atmospheric losses.'
  },
  {
    id: 'downlink',
    word: 'DOWNLINK',
    difficulty: 'Easy',
    hint: 'The signal path from a satellite DOWN to Earth receivers.',
    definition: 'A downlink is the radio frequency transmission from a satellite to an Earth station or user terminal. It delivers data, voice, video, or telemetry from the satellite to ground-based receivers.',
    realWorldRelevance: 'Direct-to-home (DTH) satellite TV services rely on downlinks to deliver hundreds of channels to small dish antennas. GPS receivers use downlinks from navigation satellites to determine position.'
  },
  {
    id: 'antenna',
    word: 'ANTENNA',
    difficulty: 'Easy',
    hint: 'A device that transmits or receives electromagnetic waves.',
    definition: 'An antenna is a transducer that converts electrical signals into electromagnetic waves for transmission, or captures electromagnetic waves and converts them back into electrical signals for reception. Antenna design determines gain, directivity, and polarization.',
    realWorldRelevance: 'Parabolic dish antennas are used in satellite ground stations to focus signals with high gain. Phased array antennas on modern satellites can electronically steer beams without moving parts.'
  },
  {
    id: 'bandwidth',
    word: 'BANDWIDTH',
    difficulty: 'Easy',
    hint: 'The range of frequencies available for transmitting data.',
    definition: 'Bandwidth is the range of frequencies within a given band that is used or available for transmitting a signal. In satellite communications, it determines the maximum data rate and number of channels that can be carried.',
    realWorldRelevance: 'A typical Ku-band satellite transponder has 36 MHz of bandwidth. High-throughput satellites (HTS) use frequency reuse and spot beams to dramatically increase effective bandwidth and capacity.'
  },
  {
    id: 'satellite',
    word: 'SATELLITE',
    difficulty: 'Easy',
    hint: 'An object placed in orbit to relay communications or gather data.',
    definition: 'A satellite is an artificial object intentionally placed into orbit around Earth or another celestial body. Communication satellites act as relay stations in space, receiving signals from one location and retransmitting them to another.',
    realWorldRelevance: 'There are over 7,000 active satellites in orbit today, providing services including broadband internet, GPS navigation, weather forecasting, and military communications.'
  },
  {
    id: 'transponder',
    word: 'TRANSPONDER',
    difficulty: 'Easy',
    hint: 'A satellite device that receives, amplifies, and retransmits signals.',
    definition: 'A transponder (transmitter-responder) is the key payload component of a communication satellite. It receives an uplink signal, shifts it to a different frequency, amplifies it, and retransmits it as a downlink signal.',
    realWorldRelevance: 'A single geostationary satellite may carry 24–72 transponders, each handling a separate frequency band. Transponder capacity is leased to broadcasters, internet providers, and government agencies.'
  },
  {
    id: 'frequency',
    word: 'FREQUENCY',
    difficulty: 'Easy',
    hint: 'The number of wave cycles per second, measured in Hertz.',
    definition: 'Frequency is the number of complete oscillations or cycles of a wave per unit time, measured in Hertz (Hz). In satellite communications, different frequency bands (L, S, C, Ku, Ka) are allocated for specific services.',
    realWorldRelevance: 'Ka-band (26.5–40 GHz) satellites offer high data rates for broadband internet. C-band (4–8 GHz) is preferred for tropical regions due to its resistance to rain fade.'
  },
  {
    id: 'signal',
    word: 'SIGNAL',
    difficulty: 'Easy',
    hint: 'An electromagnetic wave carrying information between transmitter and receiver.',
    definition: 'A signal is a time-varying quantity that conveys information. In satellite communications, signals are electromagnetic waves modulated to carry voice, data, or video information across the link between Earth and space.',
    realWorldRelevance: 'Satellite signals must travel 35,786 km to reach a GEO satellite, resulting in a round-trip delay of about 240 ms. Signal strength decreases with distance according to the inverse square law.'
  },
  {
    id: 'payload',
    word: 'PAYLOAD',
    difficulty: 'Easy',
    hint: 'The mission-specific equipment a satellite carries to perform its function.',
    definition: 'The payload is the set of equipment on a satellite that performs its primary mission. For a communication satellite, the payload includes transponders, antennas, and amplifiers. The bus (platform) supports the payload with power, attitude control, and thermal management.',
    realWorldRelevance: 'Modern communication satellite payloads can be reconfigured in orbit via software updates, allowing operators to redirect capacity to high-demand regions without launching new hardware.'
  },
  {
    id: 'eclipse',
    word: 'ECLIPSE',
    difficulty: 'Easy',
    hint: 'When Earth\'s shadow blocks sunlight from reaching a satellite.',
    definition: 'An eclipse occurs when a satellite passes through Earth\'s shadow, cutting off solar power generation. Satellites must rely on onboard batteries during eclipse periods, which can last up to 72 minutes for GEO satellites.',
    realWorldRelevance: 'GEO satellites experience eclipses around the spring and autumn equinoxes. Satellite operators must ensure battery capacity is sufficient and may reduce power consumption during eclipse to maintain service continuity.'
  },
  {
    id: 'zenith',
    word: 'ZENITH',
    difficulty: 'Easy',
    hint: 'The point directly overhead in the sky, at 90° elevation.',
    definition: 'The zenith is the point in the sky directly above an observer, at an elevation angle of 90°. In satellite communications, a satellite at zenith experiences the shortest signal path through the atmosphere, resulting in minimum atmospheric losses.',
    realWorldRelevance: 'LEO satellites pass through the zenith during their overhead passes, providing the strongest signal and lowest latency during that brief window. Ground station antennas track satellites from horizon to zenith and back.'
  },
  {
    id: 'azimuth',
    word: 'AZIMUTH',
    difficulty: 'Easy',
    hint: 'The compass bearing angle used to point an antenna toward a satellite.',
    definition: 'Azimuth is the horizontal angle measured clockwise from true north to the direction of a satellite, used to point a ground antenna. Together with elevation angle, azimuth defines the precise pointing direction for satellite dish alignment.',
    realWorldRelevance: 'Satellite dish installers use azimuth and elevation calculations based on the observer\'s latitude/longitude and the satellite\'s orbital position to align dishes for maximum signal strength.'
  },
  {
    id: 'beacon',
    word: 'BEACON',
    difficulty: 'Easy',
    hint: 'A continuous reference signal transmitted by a satellite for tracking.',
    definition: 'A beacon is a continuous, unmodulated or minimally modulated signal transmitted by a satellite at a known frequency. Ground stations use beacon signals to track the satellite, measure signal strength, and calibrate equipment.',
    realWorldRelevance: 'Satellite beacons are used to measure propagation effects like rain attenuation and scintillation. They help ground stations maintain antenna pointing accuracy and monitor satellite health.'
  },
  {
    id: 'coverage',
    word: 'COVERAGE',
    difficulty: 'Easy',
    hint: 'The geographic area on Earth that a satellite can serve.',
    definition: 'Coverage refers to the geographic area on Earth\'s surface that falls within a satellite\'s antenna beam and can receive or transmit signals. Coverage area depends on satellite altitude, antenna beamwidth, and minimum elevation angle requirements.',
    realWorldRelevance: 'A single GEO satellite can cover approximately one-third of Earth\'s surface. Three GEO satellites spaced 120° apart can provide near-global coverage, excluding polar regions above ±75° latitude.'
  },

  // ─── MEDIUM (15 words) ─────────────────────────────────────────────────────
  {
    id: 'geostationary',
    word: 'GEOSTATIONARY',
    difficulty: 'Medium',
    hint: 'An orbit at 35,786 km where a satellite appears stationary over one point on Earth.',
    definition: 'A geostationary orbit (GEO) is a circular orbit at an altitude of 35,786 km above the equator where a satellite\'s orbital period matches Earth\'s rotation period (24 hours). From the ground, the satellite appears stationary, enabling fixed dish antennas.',
    realWorldRelevance: 'Most commercial TV broadcasting, weather monitoring (GOES, Meteosat), and broadband satellites use GEO orbits. The Clarke Belt, named after Arthur C. Clarke who proposed it in 1945, is the ring of GEO slots managed by the ITU.'
  },
  {
    id: 'modulation',
    word: 'MODULATION',
    difficulty: 'Medium',
    hint: 'The process of encoding information onto a carrier wave.',
    definition: 'Modulation is the process of varying one or more properties (amplitude, frequency, or phase) of a carrier wave to encode information. Common satellite modulation schemes include BPSK, QPSK, 8PSK, and 16APSK, offering different tradeoffs between spectral efficiency and noise tolerance.',
    realWorldRelevance: 'DVB-S2 standard uses adaptive coding and modulation (ACM), dynamically switching between QPSK and 32APSK based on link conditions. This can increase throughput by up to 30% compared to fixed modulation.'
  },
  {
    id: 'footprint',
    word: 'FOOTPRINT',
    difficulty: 'Medium',
    hint: 'The geographic area on Earth illuminated by a satellite\'s antenna beam.',
    definition: 'A satellite footprint is the area on Earth\'s surface that receives a usable signal from the satellite\'s antenna. It is typically shown as contour lines of equal signal strength (EIRP) on a map, shaped by the antenna beam pattern.',
    realWorldRelevance: 'Satellite operators design footprints to match their target markets. Spot beam satellites create small, high-power footprints over specific cities or regions, while global beams cover entire hemispheres for maritime and aviation services.'
  },
  {
    id: 'latency',
    word: 'LATENCY',
    difficulty: 'Medium',
    hint: 'The time delay for a signal to travel from source to destination.',
    definition: 'Latency is the time delay between signal transmission and reception. GEO satellite links have inherent latency of ~240 ms one-way (480 ms round-trip) due to the 35,786 km distance. LEO satellites at 550 km altitude achieve latencies of 20–40 ms.',
    realWorldRelevance: 'High GEO latency makes real-time applications like VoIP and online gaming challenging. Starlink and OneWeb use LEO constellations to achieve low latency comparable to terrestrial broadband, enabling these applications over satellite.'
  },
  {
    id: 'propagation',
    word: 'PROPAGATION',
    difficulty: 'Medium',
    hint: 'The travel of electromagnetic waves through space and the atmosphere.',
    definition: 'Signal propagation describes how electromagnetic waves travel from transmitter to receiver. In satellite communications, signals traverse free space and the atmosphere, experiencing free-space path loss, atmospheric absorption, rain attenuation, and ionospheric effects.',
    realWorldRelevance: 'Ka-band signals (26.5–40 GHz) suffer significant rain fade in tropical regions. Engineers use uplink power control (ULPC) and site diversity (using two geographically separated ground stations) to mitigate propagation impairments.'
  },
  {
    id: 'carrier',
    word: 'CARRIER',
    difficulty: 'Medium',
    hint: 'The base radio frequency wave onto which information is modulated.',
    definition: 'A carrier is a continuous radio frequency wave of fixed amplitude and frequency that is modulated to carry information. In satellite communications, multiple carriers can share a transponder using frequency division multiple access (FDMA).',
    realWorldRelevance: 'A satellite transponder may carry dozens of carriers simultaneously, each from a different user or service. Carrier-to-noise ratio (C/N) is a key performance metric determining the quality of the received signal.'
  },
  {
    id: 'amplifier',
    word: 'AMPLIFIER',
    difficulty: 'Medium',
    hint: 'A device that increases the power of a signal.',
    definition: 'An amplifier is an electronic device that increases the power, voltage, or current of a signal. In satellite systems, traveling wave tube amplifiers (TWTAs) and solid-state power amplifiers (SSPAs) boost the downlink signal power in the transponder.',
    realWorldRelevance: 'Low-noise amplifiers (LNAs) at ground station receivers amplify the weak incoming satellite signal while adding minimal noise. High-power amplifiers (HPAs) at uplink stations boost the transmitted signal to overcome path losses.'
  },
  {
    id: 'polarization',
    word: 'POLARIZATION',
    difficulty: 'Medium',
    hint: 'The orientation of the electric field of an electromagnetic wave.',
    definition: 'Polarization describes the orientation of the electric field vector of an electromagnetic wave. Satellite systems use linear polarization (horizontal/vertical) or circular polarization (left-hand/right-hand) to double frequency reuse by transmitting two orthogonal signals on the same frequency.',
    realWorldRelevance: 'Ku-band satellites use dual linear polarization to carry twice as many channels in the same bandwidth. Circular polarization is preferred for mobile and maritime applications where antenna orientation varies.'
  },
  {
    id: 'demodulation',
    word: 'DEMODULATION',
    difficulty: 'Medium',
    hint: 'Extracting the original information signal from a modulated carrier wave.',
    definition: 'Demodulation is the process of extracting the original information-bearing signal from a modulated carrier wave. A demodulator in the receiver reverses the modulation process, recovering the transmitted data, voice, or video.',
    realWorldRelevance: 'Satellite receivers (set-top boxes) contain demodulators that process DVB-S2 signals, performing carrier recovery, timing recovery, and forward error correction decoding to reconstruct the original digital stream.'
  },
  {
    id: 'multiplexing',
    word: 'MULTIPLEXING',
    difficulty: 'Medium',
    hint: 'Combining multiple signals to share a single communication channel.',
    definition: 'Multiplexing is the technique of combining multiple signals or data streams into one signal over a shared medium. Satellite systems use FDMA (frequency division), TDMA (time division), CDMA (code division), and OFDM to share transponder capacity among multiple users.',
    realWorldRelevance: 'DVB-S2 multiplexes hundreds of TV channels into a single transport stream on one transponder. VSAT networks use TDMA to allow thousands of small terminals to share a single satellite transponder efficiently.'
  },
  {
    id: 'handover',
    word: 'HANDOVER',
    difficulty: 'Medium',
    hint: 'Transferring a connection from one satellite to another as it moves overhead.',
    definition: 'Handover (or handoff) is the process of transferring an active communication session from one satellite to another as a LEO satellite moves out of range. It must be seamless to avoid service interruption.',
    realWorldRelevance: 'Iridium\'s LEO constellation performs inter-satellite link handovers as satellites orbit at 780 km. Starlink uses ground-based handovers, switching user terminals between satellites every few minutes as they pass overhead.'
  },
  {
    id: 'beamwidth',
    word: 'BEAMWIDTH',
    difficulty: 'Medium',
    hint: 'The angular width of an antenna\'s main radiation lobe.',
    definition: 'Beamwidth is the angular measure of the coverage of an antenna\'s main lobe, typically defined as the angle between the half-power (-3 dB) points. Narrower beamwidth means higher gain and smaller coverage area; wider beamwidth covers more area with lower gain.',
    realWorldRelevance: 'High-throughput satellites use narrow spot beams (0.5–2° beamwidth) to concentrate power over small geographic areas, enabling frequency reuse across multiple beams and dramatically increasing system capacity.'
  },
  {
    id: 'telemetry',
    word: 'TELEMETRY',
    difficulty: 'Medium',
    hint: 'Data transmitted from a satellite to ground stations reporting its health and status.',
    definition: 'Telemetry is the automated measurement and wireless transmission of data from a satellite to ground control. It includes information about the satellite\'s power levels, temperature, attitude, fuel, and subsystem status.',
    realWorldRelevance: 'Satellite operators monitor telemetry 24/7 from mission control centers. Anomalies in telemetry data trigger alerts and may require operators to send telecommands to reconfigure or protect the satellite.'
  },
  {
    id: 'tracking',
    word: 'TRACKING',
    difficulty: 'Medium',
    hint: 'Continuously following a satellite\'s position to maintain antenna pointing.',
    definition: 'Tracking is the process of continuously monitoring and following a satellite\'s position to maintain accurate antenna pointing. Ground stations use autotrack systems that measure signal strength or use monopulse techniques to keep the antenna aligned with the satellite.',
    realWorldRelevance: 'LEO satellite ground stations must track satellites moving at ~7.5 km/s across the sky. Phased array antennas can electronically track multiple satellites simultaneously without mechanical movement.'
  },
  {
    id: 'elevation',
    word: 'ELEVATION',
    difficulty: 'Medium',
    hint: 'The angle between the horizon and the direction to a satellite.',
    definition: 'Elevation angle is the angle between the horizontal plane (horizon) and the line of sight to a satellite. Higher elevation angles result in shorter atmospheric path lengths, less atmospheric attenuation, and reduced interference from terrestrial sources.',
    realWorldRelevance: 'A minimum elevation angle of 5–10° is typically required for reliable satellite communication. In equatorial regions, GEO satellites appear at high elevation angles, while at high latitudes they appear near the horizon, increasing atmospheric losses.'
  },

  // ─── HARD (15 words) ───────────────────────────────────────────────────────
  {
    id: 'kepler',
    word: 'KEPLER',
    difficulty: 'Hard',
    hint: 'The scientist whose three laws describe planetary and satellite orbital motion.',
    definition: 'Kepler\'s laws of planetary motion describe orbital mechanics: (1) Orbits are ellipses with the central body at one focus; (2) A satellite sweeps equal areas in equal times; (3) The square of the orbital period is proportional to the cube of the semi-major axis. These laws govern all satellite orbits.',
    realWorldRelevance: 'Satellite orbit determination and prediction software is based on Kepler\'s laws. The two-line element (TLE) format used to describe satellite orbits encodes the six Keplerian orbital elements needed to predict a satellite\'s position at any time.'
  },
  {
    id: 'doppler',
    word: 'DOPPLER',
    difficulty: 'Hard',
    hint: 'The frequency shift caused by relative motion between satellite and receiver.',
    definition: 'The Doppler effect is the change in observed frequency of a wave due to relative motion between the source and observer. For LEO satellites moving at ~7.5 km/s, Doppler shifts can reach ±45 kHz at L-band, requiring receivers to compensate for accurate demodulation.',
    realWorldRelevance: 'GPS receivers must correct for Doppler shifts from multiple satellites simultaneously. LEO satellite phone systems like Iridium use Doppler pre-compensation, where the satellite adjusts its transmission frequency to account for the expected shift at the user terminal.'
  },
  {
    id: 'eccentricity',
    word: 'ECCENTRICITY',
    difficulty: 'Hard',
    hint: 'A measure of how elliptical (non-circular) a satellite\'s orbit is.',
    definition: 'Orbital eccentricity (e) describes the shape of an orbit: e=0 is a perfect circle, 0<e<1 is an ellipse, e=1 is a parabola, e>1 is a hyperbola. Highly elliptical orbits (HEO) like Molniya orbits have eccentricities of ~0.74.',
    realWorldRelevance: 'Russia uses Molniya orbits (e≈0.74, inclination 63.4°) to provide communications coverage over high-latitude regions like Siberia, where GEO satellites appear too low on the horizon. The satellite spends most of its time near apogee over the target region.'
  },
  {
    id: 'aperture',
    word: 'APERTURE',
    difficulty: 'Hard',
    hint: 'The effective collecting area of an antenna that determines its gain.',
    definition: 'Aperture is the effective area of an antenna that intercepts incoming electromagnetic waves. Antenna gain is directly proportional to aperture area: G = 4πA/λ². Larger apertures provide higher gain and narrower beamwidth.',
    realWorldRelevance: 'The Very Large Array (VLA) radio telescope uses aperture synthesis to create an effective aperture of 36 km. Satellite ground stations use large parabolic dishes (3–13 m diameter) to achieve sufficient aperture for reliable communication.'
  },
  {
    id: 'linkbudget',
    word: 'LINKBUDGET',
    difficulty: 'Hard',
    hint: 'An accounting of all gains and losses in a satellite communication link.',
    definition: 'A link budget is a systematic accounting of all signal gains and losses in a communication link, from transmitter to receiver. It calculates the received signal power and carrier-to-noise ratio (C/N) to verify the link meets performance requirements with adequate margin.',
    realWorldRelevance: 'Link budget analysis is fundamental to satellite system design. Engineers must account for transmit power, antenna gains, free-space path loss (~200 dB for GEO), atmospheric losses, and receiver noise figure to ensure the link closes with sufficient margin (typically 3–6 dB).'
  },
  {
    id: 'noisefigure',
    word: 'NOISEFIGURE',
    difficulty: 'Hard',
    hint: 'A measure of how much noise an amplifier or receiver adds to a signal.',
    definition: 'Noise figure (NF) is a measure of the degradation of signal-to-noise ratio caused by components in a signal chain. It is expressed in dB: NF = 10·log₁₀(noise factor). Lower noise figure means less degradation. Satellite LNAs typically have noise figures of 0.3–1.5 dB.',
    realWorldRelevance: 'The system noise temperature of a satellite ground station determines the minimum detectable signal. Cryogenically cooled LNAs with noise figures below 0.1 dB are used in deep space communication stations to receive extremely weak signals from distant spacecraft.'
  },
  {
    id: 'attenuation',
    word: 'ATTENUATION',
    difficulty: 'Hard',
    hint: 'The reduction in signal power as it travels through space or the atmosphere.',
    definition: 'Attenuation is the reduction in signal power as it propagates through a medium. In satellite communications, free-space path loss is the dominant attenuation (~200 dB for GEO at Ku-band). Additional attenuation comes from rain, clouds, atmospheric gases, and ionospheric effects.',
    realWorldRelevance: 'Rain attenuation at Ka-band can exceed 20 dB during heavy rainfall, potentially causing link outages. Satellite systems use fade mitigation techniques including uplink power control, adaptive coding and modulation, and site diversity to maintain service availability.'
  },
  {
    id: 'inclination',
    word: 'INCLINATION',
    difficulty: 'Hard',
    hint: 'The angle between a satellite\'s orbital plane and Earth\'s equatorial plane.',
    definition: 'Orbital inclination is the angle between the orbital plane of a satellite and Earth\'s equatorial plane. A 0° inclination is equatorial (GEO), 90° is polar, and intermediate values create inclined orbits. Inclination determines which latitudes the satellite can serve.',
    realWorldRelevance: 'Sun-synchronous orbits have inclinations of ~98°, allowing the satellite to pass over any location at the same local solar time each day — ideal for Earth observation. GPS satellites use 55° inclination to ensure global coverage from 24 satellites.'
  },
  {
    id: 'throughput',
    word: 'THROUGHPUT',
    difficulty: 'Hard',
    hint: 'The actual data rate successfully delivered through a satellite link.',
    definition: 'Throughput is the actual amount of data successfully transmitted through a communication link per unit time, accounting for overhead, retransmissions, and protocol inefficiencies. It is always less than the raw channel capacity (Shannon limit).',
    realWorldRelevance: 'High-throughput satellites (HTS) like ViaSat-3 achieve over 1 Tbps total throughput using hundreds of spot beams and aggressive frequency reuse. This enables affordable broadband internet for aviation, maritime, and rural users.'
  },
  {
    id: 'synchronous',
    word: 'SYNCHRONOUS',
    difficulty: 'Hard',
    hint: 'An orbit where the satellite\'s period matches Earth\'s rotation.',
    definition: 'A synchronous orbit is one where the satellite\'s orbital period matches Earth\'s rotation period (approximately 24 hours). A geostationary orbit is a special case of synchronous orbit that is also circular and equatorial, causing the satellite to appear stationary.',
    realWorldRelevance: 'Geosynchronous satellites that are not equatorial trace a figure-eight pattern (analemma) in the sky as seen from the ground. This inclined geosynchronous orbit (IGSO) is used by some navigation systems like IRNSS/NavIC.'
  },
  {
    id: 'perigee',
    word: 'PERIGEE',
    difficulty: 'Hard',
    hint: 'The point in an elliptical orbit closest to Earth.',
    definition: 'Perigee is the point in an elliptical orbit where the satellite is closest to Earth. At perigee, the satellite moves fastest (conservation of angular momentum). Perigee altitude determines atmospheric drag effects and radiation belt exposure.',
    realWorldRelevance: 'Satellites are typically launched into a low-perigee transfer orbit (e.g., 200 km perigee) and then fire their apogee kick motor at apogee to raise the perigee to the operational orbit. Perigee altitude must be above ~300 km to avoid rapid orbital decay.'
  },
  {
    id: 'apogee',
    word: 'APOGEE',
    difficulty: 'Hard',
    hint: 'The point in an elliptical orbit farthest from Earth.',
    definition: 'Apogee is the point in an elliptical orbit where the satellite is farthest from Earth. At apogee, the satellite moves slowest. The geostationary transfer orbit (GTO) has an apogee at 35,786 km, where the apogee kick motor fires to circularize the orbit.',
    realWorldRelevance: 'Molniya orbit satellites spend approximately 8 hours near apogee (40,000 km) over the northern hemisphere, providing extended coverage windows. Three Molniya satellites with staggered orbits can provide continuous coverage of high-latitude regions.'
  },
  {
    id: 'eirp',
    word: 'EIRP',
    difficulty: 'Hard',
    hint: 'Effective Isotropic Radiated Power — a measure of transmitter + antenna power.',
    definition: 'EIRP (Effective Isotropic Radiated Power) is the product of the transmitter power and the antenna gain, expressed in dBW or dBm. It represents the power that would need to be radiated by an isotropic antenna to produce the same signal strength in the direction of maximum antenna gain.',
    realWorldRelevance: 'Satellite EIRP footprint maps show contours of equal EIRP in dBW, helping engineers determine the minimum dish size needed at each location. A higher EIRP allows smaller, cheaper user terminals — critical for consumer satellite services.'
  },
  {
    id: 'refraction',
    word: 'REFRACTION',
    difficulty: 'Hard',
    hint: 'The bending of radio waves as they pass through layers of the atmosphere.',
    definition: 'Atmospheric refraction is the bending of radio waves as they pass through layers of the atmosphere with varying refractive index. Tropospheric refraction causes signals to bend slightly toward Earth, effectively increasing the radio horizon. Ionospheric refraction affects signals below ~3 GHz.',
    realWorldRelevance: 'Refraction allows satellite signals to be received at slightly below the geometric horizon. However, multipath refraction can cause signal fading. The ionosphere causes group delay and phase advance that must be corrected in precision GPS applications.'
  },
  {
    id: 'scintillation',
    word: 'SCINTILLATION',
    difficulty: 'Hard',
    hint: 'Rapid random fluctuations in signal amplitude and phase caused by atmospheric turbulence.',
    definition: 'Scintillation refers to rapid, random fluctuations in the amplitude, phase, and angle of arrival of a radio signal caused by irregularities in the refractive index of the troposphere or ionosphere. It is most severe at low elevation angles and high frequencies.',
    realWorldRelevance: 'Ionospheric scintillation near the equatorial and polar regions can cause GPS signal outages and errors. Tropospheric scintillation at Ka-band can add 1–2 dB of signal variation, requiring additional link margin in satellite system design.'
  }
];

export function getWordsByDifficulty(difficulty: 'Easy' | 'Medium' | 'Hard'): WordEntry[] {
  return wordDatabase.filter(w => w.difficulty === difficulty);
}

export function selectRandomWord(words: WordEntry[], excludeIds: Set<string> = new Set()): WordEntry {
  const available = words.filter(w => !excludeIds.has(w.id));
  const pool = available.length > 0 ? available : words;
  return pool[Math.floor(Math.random() * pool.length)];
}
