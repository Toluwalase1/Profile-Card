# Profile Card

A simple, responsive profile card built with plain HTML, CSS, and JavaScript.

## What It Does

This project renders a personal profile card with the following content:

- A root profile card container with `data-testid="test-profile-card"`
- A user name, bio, and avatar image
- A live current time display in epoch milliseconds
- Social links that open in a new tab
- Separate hobbies and dislikes lists

The time display is updated with `Date.now()` on load and refreshed every second.

## Files

- `index.html` - semantic markup for the profile card
- `styles.css` - layout, spacing, and monochrome UI styling
- `script.js` - live time updates
- `Toluu.jpeg` - local avatar image used by the card

## Requirements Covered

- Semantic structure using `main`, `article`, `figure`, `nav`, and `section`
- Required `data-testid` attributes for testing stability
- Accessible image alt text
- Keyboard-focusable social links
- Responsive layout for mobile, tablet, and desktop

## How To Run

1. Open the `Profile-Card` folder in VS Code or any file explorer.
2. Open `index.html` in a browser.

If you are using VS Code, you can also use a live server extension to preview the page.

## Notes

- The avatar image must remain in the same folder as `index.html` unless you update the `src` path.
- The current UI is intentionally minimal and monochrome.