                    /* Calculation of theory and practical date from training period */
                    
/*Implemented by Ayush Pal */

export const getTrainingSplit = async (inputDuration) => {
  /*Data as given in wtc_trainee pdf */
  const rawMap = {
    '02 W': { Theory: '02 W', Practical: '00 W' },
    '03 W': { Theory: '01 W', Practical: '02 W' },
    '04 W': { Theory: '00 W', Practical: '04 W' },
    '06 W': { Theory: '01 W', Practical: '05 W' },
    '01 Y': { Theory: '01 W', Practical: '51 W' },
    '06 M': { Theory: '01 M', Practical: '05 M' },
    '01 M': { Theory: '01 M', Practical: '00 M' },
    '02 Y': { Theory: '06 M', Practical: '18 M' },
    '21 D': { Theory: '21 D', Practical: '00 D' },
    '12 D': { Theory: '12 D', Practical: '00 D' },
    '78 D': { Theory: '78 D', Practical: '00 D' }
  };

  // Normalize input to match keys in rawMap
  const cleanedInput = inputDuration?.toUpperCase().replace(/\s+/g, '');
  const match = cleanedInput?.match(/^(\d+)([DWMY])$/);

  if (!match) {
    return JSON.stringify([{ error: 'Invalid format' }]);
  }

  const [_, num, unit] = match;
  const key = `${num.padStart(2, '0')} ${unit}`;
  const result = rawMap[key];

  if (!result) {
    return JSON.stringify([{ error: 'Training period not found' }]);
  }

  return JSON.stringify([result]);
};
