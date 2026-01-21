export const nodes = {
  Howrah: { x: 80, y: 240 },
  Esplanade: { x: 250, y: 220 },
  ParkStreet: { x: 300, y: 280 },
  Sealdah: { x: 340, y: 190 },
  SaltLake: { x: 520, y: 180 },
  NewTown: { x: 580, y: 140 },
  Airport: { x: 560, y: 80 },
  Gariahat: { x: 360, y: 350 },
  Jadavpur: { x: 330, y: 430 },
  Behala: { x: 180, y: 360 }
};

/**
 * IMPORTANT:
 * Every road is BIDIRECTIONAL.
 * If A -> B exists, B -> A MUST exist.
 */
export const edges = {
  Howrah: {
    Esplanade: { d: 6, t: 1.3 }
  },

  Esplanade: {
    Howrah: { d: 6, t: 1.3 },
    ParkStreet: { d: 2, t: 1.5 },
    Sealdah: { d: 3, t: 1.2 }
  },

  ParkStreet: {
    Esplanade: { d: 2, t: 1.5 },
    Gariahat: { d: 5, t: 1.6 },
    Behala: { d: 7, t: 1.5 } // ✅ reverse added
  },

  Sealdah: {
    Esplanade: { d: 3, t: 1.2 },
    SaltLake: { d: 7, t: 1.8 }
  },

  SaltLake: {
    Sealdah: { d: 7, t: 1.8 },
    Gariahat: { d: 6, t: 1.4 },
    NewTown: { d: 3, t: 1.4 }
  },

  NewTown: {
    SaltLake: { d: 3, t: 1.4 },
    Airport: { d: 5, t: 1.2 }
  },

  Airport: {
    NewTown: { d: 5, t: 1.2 }
  },

  Gariahat: {
    ParkStreet: { d: 5, t: 1.6 },
    SaltLake: { d: 6, t: 1.4 },
    Jadavpur: { d: 4, t: 1.3 }
  },

  Jadavpur: {
    Gariahat: { d: 4, t: 1.3 }
  },

  Behala: {
    ParkStreet: { d: 7, t: 1.5 } // ✅ reverse added
  }
};
