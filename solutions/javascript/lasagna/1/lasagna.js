 export const EXPECTED_MINUTES_IN_OVEN = 40;
 export const LAYERS_TIME = 2;

export function remainingMinutesInOven(actualMinutesInOven) {
  return EXPECTED_MINUTES_IN_OVEN - actualMinutesInOven;
}

 export function preparationTimeInMinutes(layers) {
  return LAYERS_TIME * layers;
}

 export function totalTimeInMinutes(numberOfLayers, actualMinutesInOven) {
return preparationTimeInMinutes(numberOfLayers) + actualMinutesInOven;
}

totalTimeInMinutes(4 , 30)



