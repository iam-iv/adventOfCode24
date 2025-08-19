/** Gets text from input file and returns and string array with the lines of the text
 * @param dayOfAdvent A string that represents the relative path to the input txt file
 */
const getLinesFromInputFile = async (
    dayOfAdvent: number,
): Promise<string[]> => {
    const textFile = await Deno.readTextFile(
        `./input/inputDay${dayOfAdvent}.txt`,
    );
    return textFile.trimEnd().split("\n");
}; /** Gets text from input file and returns and string array with the lines of the text
 * @param dayOfAdvent A string that represents the relative path to the input txt file
 */

const getRawTextFromInputFile = async (
    dayOfAdvent: number,
): Promise<string> => {
    const textFile = await Deno.readTextFile(
        `./input/inputDay${dayOfAdvent}.txt`,
    );
    return textFile.trimEnd();
};
export { getLinesFromInputFile, getRawTextFromInputFile };
