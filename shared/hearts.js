/* ==========================================================================
   Shared Hearts Animation — Common across Ioi, Ove, and Shreya-.. repos
   ========================================================================== */

/**
 * Creates a floating heart element and appends it to the document body.
 * The heart floats upward and is automatically removed after its animation.
 *
 * @param {Object} [options] - Configuration options
 * @param {string} [options.emoji='❤️']        - Heart emoji to display
 * @param {number} [options.interval=500]       - Spawn interval in ms
 * @param {number} [options.minDuration=4]      - Min animation duration in seconds
 * @param {number} [options.maxDuration=8]      - Max animation duration in seconds
 * @param {number} [options.removeAfter=8000]   - Remove element after this many ms
 */
function createHeart(options) {
  var opts = options || {};
  var emoji = opts.emoji || '❤️';
  var minDuration = opts.minDuration || 4;
  var maxDuration = opts.maxDuration || 8;
  var removeAfter = opts.removeAfter || 8000;

  var heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (minDuration + Math.random() * (maxDuration - minDuration)) + 's';
  heart.innerText = emoji;
  document.body.appendChild(heart);
  setTimeout(function () {
    heart.remove();
  }, removeAfter);
}

/**
 * Starts the floating hearts animation loop.
 *
 * @param {Object} [options] - Configuration options (passed to createHeart)
 * @param {number} [options.interval=500] - Spawn interval in ms
 * @returns {number} The interval ID (use clearInterval to stop)
 */
function startHearts(options) {
  var opts = options || {};
  var interval = opts.interval || 500;
  return setInterval(function () {
    createHeart(opts);
  }, interval);
}
