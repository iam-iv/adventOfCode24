import { getLinesFromInputFile } from "./utils.ts";

type MapLetter = Map<number[], { dir: number[]; value: number }>;

const getMatrixFromInputFile = async (): Promise<number[][]> => {
  const lines = await getLinesFromInputFile(4);
  return lines.map((line) => {
    return line
      .replace(/X/g, "1")
      .replace(/M/g, "2")
      .replace(/A/g, "3")
      .replace(/S/g, "4")
      .split("")
      .map((e) => parseInt(e));
  });
};

try {
  const matrix: number[][] = await getMatrixFromInputFile();
  const captureLetters = (
    lineIndex: number,
    letterIndex: number,
    dir?: number[][],
  ): MapLetter => {
    let coords: number[][] = [
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 0],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1],
    ];
    if (dir) coords = dir;
    const letterMap = new Map();
    coords.forEach((coor, _) => {
      const matrixCoord = [lineIndex + coor[0], letterIndex + coor[1]];
      if (matrixCoord[0] >= 0 && matrixCoord[1] >= 0)
        letterMap.set(matrixCoord, {
          dir: coor,
          value: matrix.at(matrixCoord[0])?.at(matrixCoord[1]),
        });
    });
    return letterMap;
  };

  // deno-lint-ignore no-inner-declarations
  function findXmas(
    lineIndex: number,
    letterIndex: number,
    letter: number,
    setOfCoords: number[][],
    dir?: number[],
  ): number[][] {
    if (
      setOfCoords.some(
        (coord) => coord[0] === lineIndex && coord[1] === letterIndex,
      )
    ) {
      return setOfCoords;
    }
    setOfCoords.push([lineIndex, letterIndex]);
    if (letter == 4) {
      return setOfCoords;
    }
    const letterMap = captureLetters(
      lineIndex,
      letterIndex,
      dir ? [dir] : undefined,
    );
    const foundLetters = Array.from(letterMap.entries())
      .filter(([_, { value }]) => value === letter + 1)
      .map(([coords, { value, dir }]) => {
        return {
          coords,
          value,
          dir,
        };
      });
    if (foundLetters.length == 0) {
      return setOfCoords;
    }

    for (const _letter of foundLetters) {
      return [
        ...findXmas(
          _letter.coords[0],
          _letter.coords[1],
          _letter.value,
          [...setOfCoords],
          _letter.dir,
        ),
      ];
    }
  }

  const xmas = matrix
    .map((line, lineIndex) => {
      return line.map((letter, letterIndex) => {
        if (letter != 1) return;
        for (const searchRun of findXmas(lineIndex, letterIndex, letter, [])) {
          return searchRun;
        }
      });
    })
    .flat()
    .filter(Boolean);
  const grid = matrix.map((line, lineIndex) => {
    return line
      .map((letter: any, letterIndex: any) => {
        const found = xmas
          .flat()
          .findIndex((e) => e && e[0] == lineIndex && e[1] == letterIndex);
        if (found >= 0) return letter;
        else return ".";
      })
      .join("");
  });
  console.log(grid.join("\n"));
  console.log("occurrences", xmas.length);
} catch (e) {
  console.error(e);
}
