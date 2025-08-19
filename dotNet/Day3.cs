using System.Text.RegularExpressions;

namespace adventOfCode24;

public class Day3
{
    public static string rawInput;
    private List<string> regexedInput;
    private List<string> validMultiplications;

    public Day3()
    {
        Utils utils = new Utils();
        rawInput = utils.GetRawTextFromInputFile(3);
    }

    private int GetSum(List<string> multiplications)
    {
        return multiplications.Aggregate(0, ((sum, match) =>
        {
            var intRegex = new Regex(@"-?\b\d+\b");
            var factors = intRegex.Matches(match).Select(e => e.Value).ToList();

            if (factors.Count > 0)
            {
                var multiplicationResult = factors.Aggregate(1, ((acc, factor) => Int32.Parse(factor) * acc));
                return sum + multiplicationResult;
            }

            return sum;
        }));
    }

    public void GetMultiplicationsFromInput()
    {
        var mulRegex = new Regex(@"mul\((-?\d{1,3}),(-?\d{1,3})\)");
        regexedInput = mulRegex.Matches(rawInput).Select(e => e.Value).ToList();
    }
    public void GetDoAndDontMultiplication()
    {
        var mulRegex = new Regex(@"(mul\((-?\d{1,3}),(-?\d{1,3})\))|(do\(\))|(don\'t\(\))");
        regexedInput = mulRegex.Matches(rawInput).Select(e => e.Value).ToList();
    }

    public int GetSummedRawMultiplications()
    {
        return GetSum(regexedInput);
    }
    public int GetSummedValidMultiplications()
    {
        var lastDontIndex = 0;
        var valid= regexedInput.Select(((s, i) => (s,i))).Aggregate(new List<string>(), ((valid, match) =>
        {
            if (match.s == "do()") lastDontIndex = 0;
            else if (match.s == "don't()") lastDontIndex = match.i;
            if (lastDontIndex == 0) {
                valid.Add(match.s);
            }
            return valid;            
        }));
        return GetSum(valid);
    }
}