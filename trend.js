// Draws the active-power trend of the main page at the width it is given: steps
// between samples, as the client's graph draws them, with the four limits.
{
  const samples = [['14:05', 110], ['14:10', 112], ['14:15', 115.5], ['14:20', 114.3], ['14:25', 120.7],
    ['14:30', 118.3], ['14:35', 123.3], ['14:40', 125.2], ['14:45', 128], ['14:50', 130.1], ['14:55', 131.8],
    ['15:00', 135.7], ['15:02', 125]];
  const limits = [138, 133, 118, 113];
  const svg = document.getElementById('trend');
  const names = JSON.parse(svg.dataset.limits);
  const height = 250;

  const draw = () => {
    const width = svg.clientWidth;
    const last = samples.length - 1;
    const x = (i) => 8 + (i * (width - 24)) / last;
    const y = (value) => height - 30 - ((value - 108) * (height - 52)) / 32;
    const limitLines = limits.map((value, i) => {
      const colour = i === 0 || i === 3 ? '#ff5a4d' : '#e3a53a';
      const high = i < 2;
      return `<line x1="0" x2="${width}" y1="${y(value)}" y2="${y(value)}" stroke="${colour}" stroke-dasharray="4 5" opacity=".75"/>`
        + `<text x="${high ? 4 : width - 4}" y="${y(value) - 6}" text-anchor="${high ? 'start' : 'end'}" fill="${colour}">${names[i]}</text>`;
    });
    const line = samples.map(([, value], i) => (i ? `H${x(i)}V${y(value)}` : `M${x(0)} ${y(value)}`)).join('');
    const every = width < 700 ? 4 : 2;
    const times = samples.map(([time], i) => (i % every || i === last ? ''
      : `<text x="${x(i)}" y="${height - 8}" fill="#a3a9b0" text-anchor="${i ? 'middle' : 'start'}">${time}</text>`));
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.innerHTML = `${limitLines.join('')}<path d="${line}" fill="none" stroke="#eceef0" stroke-width="2.5"/>`
      + `<circle cx="${x(last)}" cy="${y(samples[last][1])}" r="6" fill="#ff4f00"/>${times.join('')}`;
  };
  new ResizeObserver(draw).observe(svg);
}
