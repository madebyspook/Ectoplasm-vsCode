-- Summarize enabled cards by category.
WITH cards (id, name, category, enabled, weight) AS (
  VALUES
    (1, 'Ectoplasm', 'theme', TRUE, 1.0),
    (2, 'Glow', 'effect', FALSE, 0.5),
    (3, 'Preview', 'theme', TRUE, 0.75)
)
SELECT category, COUNT(*) AS card_count, ROUND(AVG(weight), 2) AS average_weight
FROM cards
WHERE enabled AND name IS NOT NULL
GROUP BY category
ORDER BY average_weight DESC;
