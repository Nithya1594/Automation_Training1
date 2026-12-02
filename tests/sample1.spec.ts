
import { test, expect } from '@playwright/test';

// Exercise 1: Display your name
test('Display my name', async () => {
    console.log("Kanaka Nithya");
});

// Exercise 2: Create variables
test('Create variables', async () => {

    let name: string = "Kumar";
    const age: number = 30;
    let city: string = "Chennai";

    console.log("Name:", name);
    console.log("Age:", age);
    console.log("City:", city);

});

// Exercise 3: Calculate
test('Perform calculations', async () => {

    let num1: number = 20;
    let num2: number = 10;

    console.log("Addition:", num1 + num2);
    console.log("Subtraction:", num1 - num2);
    console.log("Multiplication:", num1 * num2);
    console.log("Division:", num1 / num2);

});

// Exercise 4: Condition
test('Check student grade', async () => {

    let marks: number = 75;

    if (marks >= 90) {
        console.log("Grade A");
    }
    else if (marks >= 60) {
        console.log("Grade B");
    }
    else {
        console.log("Grade C");
    }

});

// Exercise 5: Loop
test('Print numbers using loop', async () => {

    for (let i: number = 1; i <= 5; i++) {
        console.log(i);
    }

});

// Exercise 6: Function
function addNumbers(a: number, b: number): number {
    return a + b;
}

test('Call addition function', async () => {

    let result: number = addNumbers(10, 20);

    console.log("Addition Result:", result);

    expect(result).toBe(30);

});

// Bonus: Browser page validation
test('Login page validation', async ({ page }) => {

    // Exercise 1: Display name
    console.log("QA Tester: Kanaka Nithya");

    // Exercise 2: Create variable
    const url: string = "https://example.com";

    // Exercise 3: Calculate
    let a: number = 10;
    let b: number = 20;

    console.log("Total:", a + b);

    // Open website
    await page.goto(url);

    // Exercise 4: Condition
    const title: string = await page.title();

    if (title === "Example Domain") {
        console.log("Page title is correct");
    } else {
        console.log("Page title is incorrect");
    }

    // Exercise 5: Loop
    for (let i: number = 1; i <= 3; i++) {
        console.log("Test iteration:", i);
    }

    // Exercise 6: Function
    function displayResult(status: string): string {
        return "Test Status: " + status;
    }

    console.log(displayResult("Passed"));

    // Validate page title
    await expect(page).toHaveTitle("Example Domain");

});
