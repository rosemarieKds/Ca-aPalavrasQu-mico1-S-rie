const SIZE = 25;

const words = [
    "SUSTENTABILIDADE",
    "ELETROQUIMICA",
    "TRANSFORMACAO",
    "SOLUBILIDADE",
    "CATALISADOR",
    "TECNOLOGIA",
    "SUBSTANCIA",
    "PROPRIEDADE",
    "BIOMATERIAL",
    "RECICLAGEM",
    "DENSIDADE",
    "MOLECULA",
    "ELEMENTO",
    "ENERGIA",
    "MISTURA",
    "SOLVENTE",
    "SOLUTO",
    "ATOMO",
    "REACAO",
    "INOVACAO"
];

const grid = document.getElementById("grid");
const wordList = document.getElementById("words");

let matrix;
let found = [];
let firstCell = null;
let placements = {};

function createMatrix() {
    matrix = Array.from({ length: SIZE }, () =>
        Array(SIZE).fill("")
    );

    placements = {};

    const directions = [
        [0, 1], [0, -1],
        [1, 0], [-1, 0],
        [1, 1], [-1, -1],
        [1, -1], [-1, 1]
    ];

    const orderedWords = [...words].sort(
        (a, b) => b.length - a.length
    );

    for (const word of orderedWords) {
        let placed = false;

        for (let attempt = 0; attempt < 5000 && !placed; attempt++) {
            const dir = directions[
                Math.floor(Math.random() * directions.length)
            ];

            const row = Math.floor(Math.random() * SIZE);
            const col = Math.floor(Math.random() * SIZE);

            const endRow = row + dir[0] * (word.length - 1);
            const endCol = col + dir[1] * (word.length - 1);

            if (
                endRow < 0 || endRow >= SIZE ||
                endCol < 0 || endCol >= SIZE
            ) continue;

            let valid = true;

            for (let i = 0; i < word.length; i++) {
                const r = row + dir[0] * i;
                const c = col + dir[1] * i;

                if (matrix[r][c] !== "" &&
                    matrix[r][c] !== word[i]) {
                    valid = false;
                    break;
                }
            }

            if (!valid) continue;

            const cells = [];

            for (let i = 0; i < word.length; i++) {
                const r = row + dir[0] * i;
                const c = col + dir[1] * i;

                matrix[r][c] = word[i];
                cells.push(`${r}-${c}`);
            }

            placements[word] = cells;
            placed = true;
        }

        if (!placed) {
            throw new Error("Erro ao posicionar " + word);
        }
    }

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            if (matrix[r][c] === "") {
                matrix[r][c] =
                    alphabet[Math.floor(Math.random() * alphabet.length)];
            }
        }
    }
}

function drawGrid() {
    grid.innerHTML = "";

    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            const cell = document.createElement("div");

            cell.className = "cell";
            cell.textContent = matrix[r][c];
            cell.dataset.row = r;
            cell.dataset.col = c;

            cell.addEventListener("click", () => handleClick(r, c));

            grid.appendChild(cell);
        }
    }
}

function drawWords() {
    wordList.innerHTML = "";

    words.forEach(word => {
        const li = document.createElement("li");
        li.textContent = word;
        li.id = "w-" + word;
        wordList.appendChild(li);
    });
}

function handleClick(r, c) {
    const id = `${r}-${c}`;

    if (!firstCell) {
        firstCell = { r, c };

        document.querySelectorAll(".cell").forEach(cell => {
            cell.classList.remove("start");
        });

        getCell(r, c).classList.add("start");
        return;
    }

    const secondCell = { r, c };

    checkWord(firstCell, secondCell);

    firstCell = null;

    document.querySelectorAll(".cell").forEach(cell => {
        cell.classList.remove("start");
    });
}

function getCell(r, c) {
    return grid.querySelector(
        `.cell[data-row="${r}"][data-col="${c}"]`
    );
}

function checkWord(start, end) {
    const dr = end.r - start.r;
    const dc = end.c - start.c;

    if (dr === 0 && dc === 0) return;

    if (
        dr !== 0 && dc !== 0 &&
        Math.abs(dr) !== Math.abs(dc)
    ) {
        return;
    }

    const length = Math.max(Math.abs(dr), Math.abs(dc)) + 1;

    const stepR = dr === 0 ? 0 : dr / Math.abs(dr);
    const stepC = dc === 0 ? 0 : dc / Math.abs(dc);

    let selected = "";

    const cells = [];

    for (let i = 0; i < length; i++) {
        const r = start.r + stepR * i;
        const c = start.c + stepC * i;

        selected += matrix[r][c];
        cells.push(`${r}-${c}`);
    }

    const reverse = selected.split("").reverse().join("");

    const matched = words.find(word =>
        word === selected || word === reverse
    );

    if (!matched || found.includes(matched)) {
        return;
    }

    found.push(matched);

    cells.forEach(id => {
        const [r, c] = id.split("-").map(Number);
        getCell(r, c).classList.add("found");
    });

    document.getElementById("w-" + matched)
        .classList.add("found");

    updateScore();

    if (found.length === words.length) {
        document.getElementById("message").textContent =
            "Parabéns! Você encontrou todos os conceitos!";
    }
}

function updateScore() {
    document.getElementById("count").textContent =
        `${found.length} / ${words.length}`;

    document.getElementById("score").textContent =
        found.reduce((total, word) => total + word.length * 10, 0);
}

function newGame() {
    found = [];
    firstCell = null;

    document.getElementById("message").textContent = "";

    createMatrix();
    drawGrid();
    drawWords();
    updateScore();
}

document.getElementById("reset").addEventListener("click", newGame);

newGame();