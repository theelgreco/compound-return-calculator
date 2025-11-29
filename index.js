const readline = require("node:readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const prompt = (str) => {
    return new Promise((resolve) => {
        rl.question(str + ": ", (answer) => {
            resolve(answer);
            // rl.close();
        });
    });
};

function calculateCompoundInterest(startingBalance, amountToInvestPerYear, interestAsPercent, yearsToCalculate) {
    const interestPerMonth = interestAsPercent / 1200;
    const amountPerMonth = amountToInvestPerYear / 12;
    const monthsToCalculate = yearsToCalculate * 12;

    let total = startingBalance;

    const months = {};

    for (let i = 0; i < monthsToCalculate; i++) {
        total += amountPerMonth;
        total *= 1 + interestPerMonth;

        if (i !== 0 && i % 12 === 0) {
            months[i] = {
                year: i / 12,
                amount: Math.floor(total),
            };
        }
    }

    months[yearsToCalculate * 12] = {
        year: yearsToCalculate,
        amount: Math.floor(total),
    };

    console.table(months);

    return total;
}

let running = true;

async function main() {
    console.log("");
    const a = parseFloat(await prompt("What is your starting balance?"));
    const b = parseFloat(await prompt("How much money will you invest per year?"));
    const c = parseFloat(await prompt("What is the average interest per year (%)?"));
    const d = parseFloat(await prompt("How many years would you like to calculate for?"));

    const withoutInterest = a + b * d;
    const withInterest = Math.floor(calculateCompoundInterest(a, b, c, d));

    console.log("");
    console.log("Without interest: ", withoutInterest);
    console.log("With interest: ", withInterest);
    console.log("");

    running = await prompt("Calculate again? (Y/n)");

    if (running.toLowerCase() === "y") {
        await main();
    } else {
        process.exit();
    }
}

(async () => await main())();
