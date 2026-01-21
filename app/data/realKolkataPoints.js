export const realKolkataPoints = {
    // HOWRAH & WEST
    Howrah:        { lat: 22.5958, lon: 88.2636 },
    Shibpur:       { lat: 22.5870, lon: 88.2620 },
    Santragachi:   { lat: 22.5866, lon: 88.2830 },
    Bally:         { lat: 22.6480, lon: 88.3400 },

    // NORTH KOLKATA
    DumDum:        { lat: 22.6330, lon: 88.4220 },
    Belgachia:     { lat: 22.6090, lon: 88.3920 },
    Shyambazar:    { lat: 22.6010, lon: 88.3730 },
    Sovabazar:     { lat: 22.6005, lon: 88.3600 },
    Chitpur:       { lat: 22.6050, lon: 88.3500 },
    Bagbazar:      { lat: 22.6030, lon: 88.3650 },

    // CENTRAL
    Esplanade:     { lat: 22.5726, lon: 88.3639 },
    Dalhousie:     { lat: 22.5710, lon: 88.3490 },
    ParkStreet:    { lat: 22.5535, lon: 88.3511 },
    Sealdah:       { lat: 22.5667, lon: 88.3700 },
    CollegeStreet: { lat: 22.5740, lon: 88.3620 },
    Entally:       { lat: 22.5520, lon: 88.3790 },

    // EAST
    SaltLake:      { lat: 22.5867, lon: 88.4170 },
    SectorV:       { lat: 22.5680, lon: 88.4300 },
    NewTown:       { lat: 22.5800, lon: 88.4700 },
    Rajarhat:      { lat: 22.6200, lon: 88.4700 },
    Airport:       { lat: 22.6547, lon: 88.4467 },

    // SOUTH
    Gariahat:      { lat: 22.5170, lon: 88.3670 },
    Ballygunge:    { lat: 22.5270, lon: 88.3640 },
    Jadavpur:      { lat: 22.4980, lon: 88.3690 },
    Tollygunge:    { lat: 22.4920, lon: 88.3470 },
    Behala:        { lat: 22.5000, lon: 88.3090 },
    Kudghat:       { lat: 22.4850, lon: 88.3350 },
    Garia:         { lat: 22.4620, lon: 88.3950 },

    // SOUTH-EAST
    Ruby:          { lat: 22.5120, lon: 88.4010 },
    Mukundapur:    { lat: 22.5080, lon: 88.4040 },
    Kasba:         { lat: 22.5180, lon: 88.3920 },
    EMBypass:      { lat: 22.5300, lon: 88.4100 },

    // RIVER SIDE
    PrincepGhat:   { lat: 22.5600, lon: 88.3320 },
    Babughat:      { lat: 22.5700, lon: 88.3440 },
    MillenniumPark:{ lat: 22.5745, lon: 88.3500 },

    // EXTENDED
    Barasat:       { lat: 22.7200, lon: 88.4800 },
    Madhyamgram:   { lat: 22.6950, lon: 88.4560 },
    Sonarpur:      { lat: 22.4420, lon: 88.4300 },
    Narendrapur:   { lat: 22.4440, lon: 88.3920 },
    Maheshtala:    { lat: 22.5070, lon: 88.2410 }
  };

/**
 * Real Kolkata road network edges
 * IMPORTANT: Every road is BIDIRECTIONAL.
 * d = distance in km (approximate)
 * t = traffic multiplier (1.0 = normal, higher = more congestion)
 */
export const realKolkataEdges = {
  // HOWRAH & WEST connections
  Howrah: {
    Shibpur: { d: 1.5, t: 1.2 },
    Esplanade: { d: 5.8, t: 1.6 },
    Dalhousie: { d: 6.2, t: 1.5 },
    Bally: { d: 7.5, t: 1.3 }
  },

  Shibpur: {
    Howrah: { d: 1.5, t: 1.2 },
    Santragachi: { d: 2.0, t: 1.1 }
  },

  Santragachi: {
    Shibpur: { d: 2.0, t: 1.1 },
    Behala: { d: 5.5, t: 1.3 }
  },

  Bally: {
    Howrah: { d: 7.5, t: 1.3 },
    Shyambazar: { d: 4.2, t: 1.4 },
    Belgachia: { d: 3.8, t: 1.2 }
  },

  // NORTH KOLKATA connections
  DumDum: {
    Belgachia: { d: 3.5, t: 1.3 },
    Airport: { d: 4.5, t: 1.2 },
    Madhyamgram: { d: 8.0, t: 1.1 }
  },

  Belgachia: {
    DumDum: { d: 3.5, t: 1.3 },
    Shyambazar: { d: 2.0, t: 1.4 },
    SaltLake: { d: 4.0, t: 1.3 },
    Bally: { d: 3.8, t: 1.2 }
  },

  Shyambazar: {
    Belgachia: { d: 2.0, t: 1.4 },
    Sovabazar: { d: 1.8, t: 1.5 },
    Bagbazar: { d: 1.5, t: 1.6 },
    Bally: { d: 4.2, t: 1.4 }
  },

  Sovabazar: {
    Shyambazar: { d: 1.8, t: 1.5 },
    CollegeStreet: { d: 2.5, t: 1.4 },
    Bagbazar: { d: 1.0, t: 1.3 }
  },

  Chitpur: {
    Bagbazar: { d: 1.2, t: 1.5 },
    Dalhousie: { d: 2.8, t: 1.6 }
  },

  Bagbazar: {
    Sovabazar: { d: 1.0, t: 1.3 },
    Shyambazar: { d: 1.5, t: 1.6 },
    Chitpur: { d: 1.2, t: 1.5 },
    CollegeStreet: { d: 1.5, t: 1.4 }
  },

  // CENTRAL connections
  Esplanade: {
    Howrah: { d: 5.8, t: 1.6 },
    Dalhousie: { d: 1.5, t: 1.5 },
    ParkStreet: { d: 2.0, t: 1.7 },
    Sealdah: { d: 2.2, t: 1.5 },
    CollegeStreet: { d: 1.2, t: 1.6 },
    Babughat: { d: 1.0, t: 1.2 }
  },

  Dalhousie: {
    Howrah: { d: 6.2, t: 1.5 },
    Esplanade: { d: 1.5, t: 1.5 },
    PrincepGhat: { d: 1.2, t: 1.1 },
    MillenniumPark: { d: 0.8, t: 1.0 },
    Chitpur: { d: 2.8, t: 1.6 }
  },

  ParkStreet: {
    Esplanade: { d: 2.0, t: 1.7 },
    Ballygunge: { d: 2.5, t: 1.6 },
    Gariahat: { d: 3.0, t: 1.8 },
    PrincepGhat: { d: 2.5, t: 1.3 }
  },

  Sealdah: {
    Esplanade: { d: 2.2, t: 1.5 },
    CollegeStreet: { d: 1.5, t: 1.4 },
    Entally: { d: 2.0, t: 1.5 },
    SaltLake: { d: 5.5, t: 1.4 }
  },

  CollegeStreet: {
    Esplanade: { d: 1.2, t: 1.6 },
    Sealdah: { d: 1.5, t: 1.4 },
    Sovabazar: { d: 2.5, t: 1.4 },
    Bagbazar: { d: 1.5, t: 1.4 }
  },

  Entally: {
    Sealdah: { d: 2.0, t: 1.5 },
    SaltLake: { d: 4.5, t: 1.3 },
    Kasba: { d: 3.5, t: 1.4 }
  },

  // EAST connections
  SaltLake: {
    Sealdah: { d: 5.5, t: 1.4 },
    Belgachia: { d: 4.0, t: 1.3 },
    Entally: { d: 4.5, t: 1.3 },
    SectorV: { d: 2.5, t: 1.2 },
    Rajarhat: { d: 5.0, t: 1.1 },
    EMBypass: { d: 4.0, t: 1.3 }
  },

  SectorV: {
    SaltLake: { d: 2.5, t: 1.2 },
    NewTown: { d: 4.5, t: 1.1 },
    EMBypass: { d: 3.0, t: 1.2 }
  },

  NewTown: {
    SectorV: { d: 4.5, t: 1.1 },
    Rajarhat: { d: 5.0, t: 1.0 },
    Airport: { d: 8.0, t: 1.1 }
  },

  Rajarhat: {
    SaltLake: { d: 5.0, t: 1.1 },
    NewTown: { d: 5.0, t: 1.0 },
    Airport: { d: 4.5, t: 1.1 },
    Barasat: { d: 12.0, t: 1.0 }
  },

  Airport: {
    DumDum: { d: 4.5, t: 1.2 },
    NewTown: { d: 8.0, t: 1.1 },
    Rajarhat: { d: 4.5, t: 1.1 },
    Madhyamgram: { d: 6.0, t: 1.1 }
  },

  // SOUTH connections
  Gariahat: {
    ParkStreet: { d: 3.0, t: 1.8 },
    Ballygunge: { d: 1.5, t: 1.5 },
    Jadavpur: { d: 3.5, t: 1.6 },
    Kasba: { d: 2.5, t: 1.4 },
    Ruby: { d: 2.0, t: 1.3 }
  },

  Ballygunge: {
    ParkStreet: { d: 2.5, t: 1.6 },
    Gariahat: { d: 1.5, t: 1.5 },
    Tollygunge: { d: 2.8, t: 1.4 }
  },

  Jadavpur: {
    Gariahat: { d: 3.5, t: 1.6 },
    Tollygunge: { d: 2.5, t: 1.3 },
    Garia: { d: 4.5, t: 1.4 },
    Ruby: { d: 3.0, t: 1.3 }
  },

  Tollygunge: {
    Ballygunge: { d: 2.8, t: 1.4 },
    Jadavpur: { d: 2.5, t: 1.3 },
    Behala: { d: 3.5, t: 1.4 },
    Kudghat: { d: 2.0, t: 1.2 }
  },

  Behala: {
    Santragachi: { d: 5.5, t: 1.3 },
    Tollygunge: { d: 3.5, t: 1.4 },
    Kudghat: { d: 2.5, t: 1.3 },
    Maheshtala: { d: 5.0, t: 1.2 }
  },

  Kudghat: {
    Tollygunge: { d: 2.0, t: 1.2 },
    Behala: { d: 2.5, t: 1.3 },
    Narendrapur: { d: 5.0, t: 1.1 }
  },

  Garia: {
    Jadavpur: { d: 4.5, t: 1.4 },
    Ruby: { d: 3.0, t: 1.3 },
    Sonarpur: { d: 6.0, t: 1.2 },
    Narendrapur: { d: 4.5, t: 1.2 }
  },

  // SOUTH-EAST connections
  Ruby: {
    Gariahat: { d: 2.0, t: 1.3 },
    Jadavpur: { d: 3.0, t: 1.3 },
    Garia: { d: 3.0, t: 1.3 },
    Mukundapur: { d: 1.5, t: 1.2 },
    Kasba: { d: 2.5, t: 1.3 }
  },

  Mukundapur: {
    Ruby: { d: 1.5, t: 1.2 },
    Kasba: { d: 2.0, t: 1.2 },
    Garia: { d: 3.5, t: 1.2 }
  },

  Kasba: {
    Gariahat: { d: 2.5, t: 1.4 },
    Entally: { d: 3.5, t: 1.4 },
    Ruby: { d: 2.5, t: 1.3 },
    Mukundapur: { d: 2.0, t: 1.2 },
    EMBypass: { d: 2.0, t: 1.3 }
  },

  EMBypass: {
    SaltLake: { d: 4.0, t: 1.3 },
    SectorV: { d: 3.0, t: 1.2 },
    Kasba: { d: 2.0, t: 1.3 }
  },

  // RIVER SIDE connections
  PrincepGhat: {
    Dalhousie: { d: 1.2, t: 1.1 },
    Babughat: { d: 1.5, t: 1.0 },
    ParkStreet: { d: 2.5, t: 1.3 }
  },

  Babughat: {
    Esplanade: { d: 1.0, t: 1.2 },
    PrincepGhat: { d: 1.5, t: 1.0 },
    MillenniumPark: { d: 0.8, t: 1.0 }
  },

  MillenniumPark: {
    Dalhousie: { d: 0.8, t: 1.0 },
    Babughat: { d: 0.8, t: 1.0 }
  },

  // EXTENDED connections
  Barasat: {
    Rajarhat: { d: 12.0, t: 1.0 },
    Madhyamgram: { d: 4.5, t: 1.1 }
  },

  Madhyamgram: {
    Airport: { d: 6.0, t: 1.1 },
    DumDum: { d: 8.0, t: 1.1 },
    Barasat: { d: 4.5, t: 1.1 }
  },

  Sonarpur: {
    Garia: { d: 6.0, t: 1.2 },
    Narendrapur: { d: 3.5, t: 1.1 }
  },

  Narendrapur: {
    Garia: { d: 4.5, t: 1.2 },
    Kudghat: { d: 5.0, t: 1.1 },
    Sonarpur: { d: 3.5, t: 1.1 }
  },

  Maheshtala: {
    Behala: { d: 5.0, t: 1.2 }
  }
};
  