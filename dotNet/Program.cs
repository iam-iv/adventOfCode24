// See https://aka.ms/new-console-template for more information

using adventOfCode24;

// Day1 day1 = new Day1();
// var diffs = day1.GetAddedDifferences();
// var score = day1.GetSimilarityScore();
// Console.WriteLine("Differences " + diffs);
// Console.WriteLine("Score " + score);
// Day2 day1 = new Day2();
// var amountOfSafeReports = day1.GetSafeReports(); 
// var amountOfDampenedReports = day1.GetDampenedReports(); 
// Console.WriteLine("Original Safe Reports " + amountOfSafeReports);
// Console.WriteLine("Dampened Reports " + amountOfDampenedReports);
// Console.WriteLine($"Total Safe Reports {amountOfSafeReports+amountOfDampenedReports}" );
Day3 day3 = new Day3();
day3.GetMultiplicationsFromInput();
var sum = day3.GetSummedRawMultiplications();
Console.WriteLine(sum);
day3.GetDoAndDontMultiplication();
var valid = day3.GetSummedValidMultiplications();
Console.WriteLine(valid);
