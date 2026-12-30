/**
 * The ballot box. Every vote is a block that contains the fingerprint (SHA-256) of the block
 * before it, so changing an old vote breaks every link after it.
 */
export const START = "0".repeat(64);

async function sha256(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** The voter's code is never stored, only its fingerprint. That is enough to stop a second vote. */
export const voterMark = (code) => sha256(`voter:${code.trim().toUpperCase()}`);

const fingerprint = ({ number, time, voter, choice, previous }) =>
  sha256(JSON.stringify([number, time, voter, choice, previous]));

export async function addVote(chain, { code, choice, time = new Date().toISOString() }) {
  const voter = await voterMark(code);
  if (chain.some((block) => block.voter === voter)) throw new Error("This voter code has already been used.");
  const block = { number: chain.length + 1, time, voter, choice, previous: chain.at(-1)?.hash ?? START };
  block.hash = await fingerprint(block);
  return [...chain, block];
}

/**
 * Works everything out again from the first block. Returns the number of the first block that
 * doesn't add up, or 0 when all of them do.
 *
 * `lastSeen` is the newest fingerprint the observers wrote down. Without it, someone who
 * controls the box could rebuild the whole chain after a change and nobody would know.
 */
export async function firstBroken(chain, lastSeen) {
  let previous = START;
  for (const [index, block] of chain.entries()) {
    const sound = block.number === index + 1 && block.previous === previous && block.hash === (await fingerprint(block));
    if (!sound) return index + 1;
    previous = block.hash;
  }
  return lastSeen && previous !== lastSeen ? chain.length || 1 : 0;
}

export function tally(chain, candidates) {
  return candidates.map((name) => ({ name, votes: chain.filter((block) => block.choice === name).length }));
}
