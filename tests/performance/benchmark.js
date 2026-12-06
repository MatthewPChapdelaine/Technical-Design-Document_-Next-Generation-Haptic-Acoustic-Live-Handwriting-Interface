const iterations = 100_000;
const started = performance.now();
let checksum = 0;

for (let i = 0; i < iterations; i += 1) {
  const dx = i % 17;
  const dy = i % 11;
  checksum += Math.sqrt(dx * dx + dy * dy);
}

const elapsed = performance.now() - started;
console.log(`Kinematic benchmark: ${elapsed.toFixed(3)} ms for ${iterations} samples`);
console.log(`Checksum: ${checksum.toFixed(3)}`);
