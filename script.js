
document.addEventListener('DOMContentLoaded', function() {

    // Select the Color Box and the Button by their IDs
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');

    /**
     * Function to generate a random Hexadecimal color code.
     * Returns a string like '#FF5733'
     */
    function getRandomColor() {
        // All possible characters in a Hex color code
        const letters = '0123456789ABCDEF';
        let color = '#';
        
        // Loop 6 times to pick 6 random characters
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        
        return color;
    }

    /**
     * Event Listener for the Button Click.
     * When clicked, it calculates a new color and applies it.
     */
    changeColorBtn.addEventListener('click', function() {
        // 1. Get a new random color
        const newColor = getRandomColor();
        
        // 2. Apply the new color to the box's background
        colorBox.style.backgroundColor = newColor;
        
        // Optional: Log the color to the console for debugging
        console.log("Color changed to: " + newColor);
    });
});