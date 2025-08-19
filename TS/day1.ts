import {getLinesFromInputFile} from "./utils.ts";

type Sets = [number[], number[]] | [];

const reduceFnInitialValue = 0;
const getArrayFromInputFile = async (): Promise<Sets> => {
    const setOne: number[] = [], setTwo: number[] = [];
    const transformFunction = (line: string) => {
        const tempArray = line.split(/\s+/g);
        setOne.push(parseInt(tempArray[0]));
        setTwo.push(parseInt(tempArray[1]));
    };
    const lines = await getLinesFromInputFile(
        1,
    );
    lines.forEach(transformFunction);
    return [setOne, setTwo];
};

const getAddedDifferences = (
    setOne: number[],
    setTwo: number[],
): number => {
    try {
        setOne.sort();
        setTwo.sort();
        return setOne.reduce(
            (previousValue, currentValue, currentIndex, _) => {
                const a = currentValue;
                const b = setTwo[currentIndex];
                const difference = Math.abs(a - b);
                return previousValue + difference;
            },
            reduceFnInitialValue,
        );
    } catch (e) {
        console.error(e);
        return 0;
    }
};

const getSimilarityScore = (setOne: number[], setTwo: number[]): number => {
    return setOne.reduce(
        (previousValue, currentValue) => {
            const score = setTwo
                .filter((el) => currentValue == el).length * currentValue;
            return previousValue + score;
        },
        reduceFnInitialValue,
    );
};

try {
    const [setOne = [], setTwo = []] = await getArrayFromInputFile();
    const diffs = getAddedDifferences(setOne, setTwo);
    const score = getSimilarityScore(setOne, setTwo);
    console.log("similarity score", score);
    console.log("added differences", diffs);
} catch (error) {
    console.log(error);
}
