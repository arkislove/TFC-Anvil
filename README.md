# Hit Pattern Calculator 🎯

A SolidJS app made for the **Terrafirmacraft mod**, specifically for the **anvil mechanic**. It calculates the best sequence of "hits" to reach a target number using predefined hit values. The app uses a depth-first search (DFS) algorithm to minimize the number of hits needed, helping players solve anvil forging patterns more efficiently.

---

## Features

- Choose from predefined hit values (negative and positive).
- Track the last three hits in history.
- Enter a target number and calculate the optimal hit sequence.
- Uses DFS to find the shortest combination of hits.
- Clear history with one click.
- Displays the final hit pattern and sum.

---

## How It Works

1. Input a target number.
2. Select hits manually (buttons on the left and right grid).
3. The app:
   - Applies your hit history.
   - Adjusts negative targets with shrink values (+16).
   - Runs DFS to find the minimal hit sequence.
   - Shows the final pattern and sum.

---

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/your-repo/hit-pattern-calculator.git
   cd hit-pattern-calculator

2. Install dependencies:
    ```bash 
    npm install

3. Run the app:
    ```bash
    npm run dev

## Example

- Target: `30`
- History: `[Bend] [Light Hit]`
- Result:
    ```code
    Pattern: Shrink x2 + Medium Hit + Light Hit + Bend = 0