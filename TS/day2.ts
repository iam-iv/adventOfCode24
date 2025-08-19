import {getLinesFromInputFile} from "./utils.ts";

const isReportSafe = (report: number[]): boolean => {
    const validityBinary = report.reduce(
        (
            prevValidityBinary,
            currentLevel,
            index,
            array,
        ) => {
            if (prevValidityBinary == 0) return 0;
            if (index == array.length - 1) return prevValidityBinary;
            const diff = currentLevel - array[index + 1];
            if (index == 0) prevValidityBinary = diff;
            const isValidDiff = Math.abs(diff) > 0 && Math.abs(diff) <= 3;
            const isAscOrDesc = diff * prevValidityBinary > 0;
            const validityBin = diff > 0 ? 1 : -1;
            return isAscOrDesc && isValidDiff ? validityBin : 0;
        },
        1,
    );
    return validityBinary != 0;
};

try {
    const lines = await getLinesFromInputFile(2);
    const reports = lines.map((line) =>
        line.split(" ").map((e) => parseInt(e))
    );
    const unsafeReports: number[][] = [];
    const safeReports = reports.filter((report) => {
        const isSafe = isReportSafe(report);
        if (!isSafe) unsafeReports.push(report);
        return isSafe;
    });
    const dampenedReports = unsafeReports.filter((report) => {
        return report.some((_, index, levels) => {
            const modArray = levels.toSpliced(index, 1);
            return isReportSafe(modArray);
        });
    });
    console.log("Safe Reports", safeReports.length);
    console.log(
        "Dampened Reports",
        dampenedReports.length + safeReports.length,
    );
} catch (e) {
    console.error(e);
}
