using Microsoft.VisualBasic;

namespace adventOfCode24;

public class Day1
{
    private static readonly List<int> SetOne;
    private static readonly List<int> SetTwo;

    static Day1()
    {
        var (s1, s2) = GetArraysFromInputFile();
        SetOne = s1;
        SetTwo = s2;
    }

    static (List<int>, List<int>) GetArraysFromInputFile()
    {
        List<string> lines;
        List<int> setOne = [], setTwo = [];
        Utils utils = new Utils();
        lines = utils.GetLinesFromInputFile(1);
        foreach (string line in lines)
        {
            string[] tempArray = line.Split(Strings.Space(3));
            setOne.Add(int.Parse(tempArray[0]));
            setTwo.Add(int.Parse(tempArray[1]));
        }

        return (setOne, setTwo);
    }

    public int GetAddedDifferences()
    {
        List<int> setOne = new List<int>(SetOne);
        List<int> setTwo = new List<int>(SetTwo);
        setOne.Sort();
        setTwo.Sort();
        return setOne.Select((t, i) => Math.Abs(t - setTwo[i])).Sum();
    }

    public int GetSimilarityScore()
    {
        List<int> setOne = new List<int>(SetOne);
        List<int> setTwo = new List<int>(SetTwo);
        return setOne.Select((t, i) => setTwo.Where(e => e == t).ToArray().Length * t).Sum();
    }
}