const pyramid = {
  x: `Building rule: each circle is formed by overlaying (combining) the lines of the two circles directly beneath it. Build the middle row from the bottom row first, check that your rule reproduces the given middle circles, then overlay the two middle circles to get the top.`,
  t: `Test your rule on the middle row first. Then check, line by line, which option has exactly the lines it should — no extra lines, none missing.`,
}
const grid = {
  x: `Look across each row and down each column: the third picture follows from the first two (by combining, subtracting, rotating or continuing a sequence). Apply the same rule to the last row to fill in the "?".`,
  t: `Check BOTH directions (rows and columns). The right answer satisfies the rule both ways.`,
}
const embedded = {
  x: `Embedded figure: the small shape on the left must appear inside the correct choice exactly — same size, same angles, same orientation — formed by the lines of the larger drawing.`,
  t: `Pick one distinctive corner or angle of the shape and trace it in each option. Eliminate options where the angle or proportions don't match.`,
}

export default {
  1: pyramid, 2: pyramid, 3: pyramid, 4: pyramid, 5: pyramid,
  6: { x: `Each hexagon contains the lines from the two hexagons directly below it, following a fixed rule. Work upward row by row to find the lines of the top hexagon.`,
       t: `Track one line direction at a time (horizontal, then each diagonal) up the pyramid.` },
  7: grid, 8: grid,
  9: { x: `The small circles change in a regular way along each row and column. Count the circles and track their positions to find what the last square needs.`, t: `Count first, then compare positions.` },
  10: grid, 11: { x: `The dots follow a counting pattern across rows and columns. Count the dots in each cell and find the number (and arrangement) that completes the pattern.`, t: `Counting patterns: add/subtract the first two cells to get the third.` },
  12: grid,
  13: { x: `The diamond of hexagons is symmetrical: opposite hexagons around the centre match. The centre takes the design that completes the symmetry of the pattern.`, t: `Compare pairs of hexagons that mirror each other across the centre.` },
  14: grid,
  15: { x: `Across each row, the third figure is the first two figures combined — the second shape is placed inside the first (circle + small circle → circle with a circle inside; square + diamond → square with a diamond inside). Apply that to the last row.`, t: `Row rule: 1st + 2nd → 3rd. Check it on rows 1 and 2 before applying it to row 3.` },
  16: { x: `In each row, the third figure is made by combining the first two shapes (overlapping them into one figure). Apply the same rule to the pentagons in the last row.`, t: `Overlay = put one shape on top of the other, keeping all lines.` },
  17: { x: `In each row, first ÷ second = third: 12 ÷ 6 = 2, 4 ÷ 4 = 1, so 4 ÷ 2 = 2.`, t: `Number grids: try +, −, ×, ÷ across the row.` },
  18: { x: `The finished square must be symmetrical. Mirror the visible half of the pattern into the missing corner and choose the piece that matches exactly.`, t: `Check the shapes that cross the cut edge — they must continue smoothly.` },
  19: embedded, 20: embedded, 21: embedded, 22: embedded, 23: embedded, 24: embedded,
  25: embedded, 26: embedded, 27: embedded, 28: embedded, 29: embedded, 30: embedded,
}
