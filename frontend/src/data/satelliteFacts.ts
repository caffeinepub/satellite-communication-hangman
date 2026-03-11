export const satelliteFacts: string[] = [
  "The first artificial satellite, Sputnik 1, was launched by the Soviet Union on October 4, 1957. It transmitted radio signals for 21 days before its batteries died, orbiting Earth every 96 minutes at an altitude of 215–939 km.",
  "Arthur C. Clarke proposed the concept of geostationary communication satellites in 1945 in a paper titled 'Extra-Terrestrial Relays.' The GEO orbit at 35,786 km is now called the Clarke Belt in his honor.",
  "GPS (Global Positioning System) uses a constellation of 31 active satellites in medium Earth orbit (MEO) at ~20,200 km altitude. Your phone needs signals from at least 4 satellites to calculate a 3D position fix.",
  "A signal traveling to a GEO satellite and back covers approximately 71,572 km — nearly twice the circumference of Earth. This journey takes about 240 milliseconds, which is why GEO satellite internet feels slightly laggy.",
  "The Iridium satellite constellation uses 66 active LEO satellites with inter-satellite links, creating a mesh network in space. It is the only system providing true global satellite phone coverage, including both poles.",
  "Rain attenuation is a major challenge for Ka-band (26.5–40 GHz) satellite systems. A heavy rainstorm can attenuate signals by 20–30 dB, potentially causing complete link outages. Engineers use site diversity and adaptive coding to combat this.",
  "The Shannon-Hartley theorem sets the theoretical maximum data rate for any communication channel: C = B × log₂(1 + S/N). Satellite engineers work to approach this limit using advanced modulation (32APSK) and turbo/LDPC error correction codes.",
  "Starlink's first-generation constellation operates at ~550 km altitude with orbital periods of about 95 minutes. Each satellite completes roughly 15 orbits per day, and the constellation requires thousands of satellites for continuous global coverage.",
  "The Van Allen radiation belts, discovered in 1958, are zones of energetic charged particles trapped by Earth's magnetic field. Satellites passing through these belts experience radiation damage, which is why most communication satellites avoid the MEO region between 2,000–8,000 km.",
  "Frequency reuse is a key technique in satellite communications. High-throughput satellites (HTS) divide their coverage into hundreds of small spot beams, reusing the same frequencies in non-adjacent beams to multiply system capacity by 20–100 times.",
  "The first commercial communication satellite, Intelsat I (Early Bird), was launched in 1965. It had a capacity of 240 telephone circuits or one TV channel — compared to modern satellites that carry hundreds of Gbps of data.",
  "Satellite link budgets must account for free-space path loss, which follows the inverse square law. At Ku-band (12 GHz), the free-space path loss to a GEO satellite is approximately 205 dB — a signal power reduction by a factor of 10²⁰·⁵.",
  "The Molniya orbit, developed by the Soviet Union, has a highly elliptical path with a 12-hour period and 63.4° inclination. This critical inclination prevents apsidal precession, keeping the apogee fixed over the northern hemisphere for extended coverage.",
  "VSAT (Very Small Aperture Terminal) networks use small dish antennas (0.6–2.4 m) to provide two-way satellite broadband to remote locations. There are over 4 million VSAT terminals deployed worldwide for banking, retail, oil platforms, and rural internet.",
  "The concept of orbital debris (space junk) is a growing concern. There are over 27,000 tracked objects in orbit, including defunct satellites and rocket stages. The Kessler Syndrome describes a cascade of collisions that could make certain orbits unusable.",
  "Satellite transponders are typically operated at 5–10 dB back-off from saturation to maintain linearity when carrying multiple carriers. Operating closer to saturation increases power efficiency but causes intermodulation distortion between carriers.",
  "The ITU (International Telecommunication Union) coordinates global satellite frequency allocations and orbital slot assignments. GEO orbital slots are spaced 2° apart in longitude to prevent interference, limiting the total number of GEO satellites to about 180.",
  "Forward error correction (FEC) is essential in satellite communications to recover data corrupted by noise. Modern DVB-S2 uses LDPC (Low-Density Parity-Check) codes that operate within 0.7 dB of the Shannon limit, dramatically improving link efficiency.",
  "The figure of merit G/T (antenna gain divided by system noise temperature) is a key parameter for satellite receivers. A higher G/T means better ability to receive weak signals. Large ground station dishes can achieve G/T values of 30–40 dB/K.",
  "Satellite attitude control maintains the satellite's orientation in space. Three-axis stabilized satellites use reaction wheels, magnetic torquers, and thrusters to keep antennas pointed at Earth and solar panels facing the Sun with precision of ±0.05°."
];

export function getRandomFact(): string {
  return satelliteFacts[Math.floor(Math.random() * satelliteFacts.length)];
}
