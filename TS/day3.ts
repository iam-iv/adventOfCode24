import { getRawTextFromInputFile } from "./utils.ts";

const getMulInstances = (inputText: string) => {
  const regex = new RegExp(/mul\((-?\d{1,3}),(-?\d{1,3})\)/g);
  return inputText.match(regex) ?? [];
};
const getMulAndDosAndDonts = (inputText: string) => {
  const regex = new RegExp(
    /(mul\((-?\d{1,3}),(-?\d{1,3})\))|(do\(\))|(don\'t\(\))/g,
  );
  return inputText.match(regex) ?? [];
};
const multiply = (instance: string) => {
  const factors = instance.match(/-?\b\d+\b/g) ?? [];
  if (factors.length === 0) return 0;
  return factors.reduce((accMul, currentFactor) => {
    if (!currentFactor) return accMul;
    return accMul * parseInt(currentFactor);
  }, 1);
};
const getSumMultiplications = (instances: string[]) => {
  if (instances.length === 0) return 0;
  return instances.reduce((sumAcc, currentInstance) => {
    return multiply(currentInstance) + sumAcc;
  }, 0);
};

const getValidMultiplications = (instances: RegExpMatchArray | []) => {
  let lastDontIndex = 0;
  return instances.reduce((validInstances, currentValue, index, _) => {
    if (currentValue == "do()") lastDontIndex = 0;
    else if (currentValue == "don't()") lastDontIndex = index;
    if (lastDontIndex == 0) {
      return [...validInstances, currentValue];
    }
    return validInstances;
  }, new Array<string>(0));
};

try {
  const rawText = await getRawTextFromInputFile(3);
  const instances = getMulInstances(rawText);
  const summedUpMultiplications = getSumMultiplications(instances);
  const mulDosAndDonts = getMulAndDosAndDonts(rawText) ?? [];
  const validMultiplications = getValidMultiplications(mulDosAndDonts);
  const summedValidMultiplications =
    getSumMultiplications(validMultiplications) ?? [];
  console.log("Summed Multiplications", summedUpMultiplications);
  console.log("Summing only valid multiplications", summedValidMultiplications);
} catch (e) {
  console.error(e);
}
