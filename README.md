# Real-Time Character Counter

A lightweight web application that monitors and displays the number of characters entered into a text area in real-time.

## Description

This project provides a functional interface where users can type text and see an updated character count. It includes a predefined limit of 50 characters. The application enforces this limit by preventing further input once the maximum is reached and changes the visual state of the counter to alert the user.

The primary goal of this repository is to demonstrate fundamental web development concepts, including:
- Document Object Model (DOM) selection and manipulation.
- Event listeners for real-time user interaction.
- Dynamic CSS styling based on application state.
- String handling and character limit enforcement.

## Features

- Real-time character tracking as the user types.
- Hard limit of 50 characters to prevent overflow.
- Visual feedback: The counter text turns red when the character limit is reached.
- Clean and responsive user interface.

## Technologies Used

- HTML5: Structural layout.
- CSS3: Styling and layout positioning (Flexbox).
- JavaScript (Vanilla): Logic, event handling, and input validation.

## How to Use

1. Clone the repository to your local machine.
2. Open the `index.html` file in any modern web browser.
3. Type into the text area provided.
4. Observe the character count updating below the input field. 
5. Note that the input will automatically stop at 50 characters and the counter will highlight in red.

## Project Structure

- `index.html`: Contains the core structure and UI elements.
- `styles.css`: Defines the visual presentation and layout.
- `script.js`: Contains the logic for character counting and UI updates.
