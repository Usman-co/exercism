//
// This is only a SKELETON file for the 'OCR Numbers' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

const DIGITS = {
  " _ | ||_|   ": "0",
  "     |  |   ": "1",
  " _  _||_    ": "2",
  " _  _| _|   ": "3",
  "   |_|  |   ": "4",
  " _ |_  _|   ": "5",
  " _ |_ |_|   ": "6",
  " _   |  |   ": "7",
  " _ |_||_|   ": "8",
  " _ |_| _|   ": "9"
};

export const convert = (input) => {
  const lines = input.split("\n");

  validate(lines);

  const numbers = [];

  for (let i = 0; i < lines.length; i += 4) {
    numbers.push(parseBlock(lines.slice(i, i + 4)));
  }

  return numbers.join(",");
};

function validate(lines) {
  if (lines.length % 4 !== 0) {
    throw new Error("Invalid row count");
  }

  const width = lines[0].length;

  if (width % 3 !== 0) {
    throw new Error("Invalid column count");
  }

  for (const line of lines) {
    if (line.length !== width) {
      throw new Error("Invalid column count");
    }
  }
}

function parseBlock(block) {
  const digits = [];
  const count = block[0].length / 3;

  for (let i = 0; i < count; i++) {
    let key = "";

    for (let row = 0; row < 4; row++) {
      key += block[row].slice(i * 3, i * 3 + 3);
    }

    digits.push(DIGITS[key] ?? "?");
  }

  return digits.join("");
}

