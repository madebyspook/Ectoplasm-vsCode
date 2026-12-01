using System;
using System.Collections.Generic;
using System.Linq;

public record ThemeCard(string Name, bool Enabled);

public static class Example
{
    // Both the lambda and the record properties have distinct scopes.
    public static IEnumerable<string> GetLabels(IEnumerable<ThemeCard> cards) =>
        cards.Where(card => card.Enabled).Select(card => $"Theme: {card.Name}");

    public static void Main()
    {
        var cards = new[] { new ThemeCard("Ectoplasm", true) };
        foreach (var label in GetLabels(cards))
        {
            Console.WriteLine(label);
        }
    }
}
