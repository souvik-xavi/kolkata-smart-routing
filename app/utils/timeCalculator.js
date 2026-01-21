export function calculateTime(distance) {
    return {
      walking: ((distance / 7) * 60).toFixed(1),
      car: ((distance / 40) * 60).toFixed(1)
    };
  }
  