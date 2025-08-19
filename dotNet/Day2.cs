using Microsoft.VisualBasic;

namespace adventOfCode24;

public class Day2
{
    private List<List<int>> UnsafeReports = [];
    private static List<List<int>> Reports;
    private static readonly List<string> Lines;

    static Day2()
    {
        Utils utils = new Utils();
        Lines = utils.GetLinesFromInputFile(2);
        Reports = Lines.Select(line => line.Split(Strings.Space(1))
                .Select(level => int.Parse(level))
                .ToList())
            .ToList();
    }

    public int GetSafeReports()
    {
        int amountOfSafeReports = Reports.Where((report) =>
        {
            var isSafe = IsReportSafe(report);
            if (!isSafe) UnsafeReports.Add(report);
            return isSafe;
        }).Count();
        return amountOfSafeReports;
    }

    public int GetDampenedReports()
    {
        var amountOfDampReports = UnsafeReports.Where((report) =>
            {
                var safePermutations = report.Where((level, index) =>
                    {
                        var modRep = report.Where((_, i) => i != index).ToList();
                        Console.WriteLine($"{report.Count} and {modRep.Count}");
                        return IsReportSafe(modRep);
                    }
                );
                return safePermutations.Any();
            }
        ).Count();
        return amountOfDampReports;
    }

    private bool IsReportSafe(List<int> report)
    {
        return report.Select((value, index) => (value, index))
            .Aggregate(1, (accValidityBin, currentLevel) =>
            {
                if (accValidityBin == 0) return 0;
                var nextItem = report.ElementAtOrDefault(currentLevel.index + 1);
                if (nextItem == 0) return accValidityBin;
                var diff = currentLevel.value - report[currentLevel.index + 1];
                if (currentLevel.index == 0) accValidityBin = diff;
                var isValidDiff = Math.Abs(diff) > 0 && Math.Abs(diff) <= 3;
                var isAscOrDesc = diff * accValidityBin > 0;
                var validityBin = diff > 0 ? 1 : -1;
                return isAscOrDesc && isValidDiff ? validityBin : 0;
            }, (validityBin => validityBin != 0));
    }
}