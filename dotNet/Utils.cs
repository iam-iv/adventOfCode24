using Microsoft.VisualBasic;

namespace adventOfCode24;

public class Utils
{
    public List<string> GetLinesFromInputFile(int day)
    {
        List<string> lines = [];
        try
        {
            using StreamReader reader = new StreamReader($"../input/inputDay{day}.txt");
            {
                string? line;
                while ((line = reader.ReadLine()) != null)
                {
                   lines.Add(line);
                }
            }
            return lines;
        }
        catch (FileNotFoundException e)
        {
            Console.WriteLine("File not Found" + e);
            return [];
        }
    }
    public string GetRawTextFromInputFile(int day)
    {
        List<string> lines = [];
        try
        {
            using StreamReader reader = new StreamReader($"../input/inputDay{day}.txt");
            return reader.ReadToEnd();
        }
        catch (FileNotFoundException e)
        {
            Console.WriteLine("File not Found" + e);
            return String.Empty;
        }
    }
}