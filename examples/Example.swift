import Foundation

enum ThemeMode: String {
    case dark, light
}

struct ThemeCard {
    let title: String
    var mode: ThemeMode = .dark
    var subtitle: String? = nil

    var label: String {
        "\(title) (\(mode.rawValue))"
    }
}

// Optional binding supplies a label for cards without a subtitle.
func describe(_ card: ThemeCard) -> String {
    guard let subtitle = card.subtitle else { return card.label }
    return "\(card.label) — \(subtitle)"
}

let cards = [ThemeCard(title: "Ectoplasm"), ThemeCard(title: "Glow", mode: .light)]
print(cards.map { describe($0) }.joined(separator: "\n"))
