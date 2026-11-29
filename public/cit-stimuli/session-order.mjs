// Shared, prearranged order for the pupil task and Paragon sequence tabs.
export const CIT_ORDERS = Object.freeze(["ABCDE", "BEDAC", "DCEBA", "CABED", "EDACB"]);

export function orderedCitBlocks(candidates) {
  return CIT_ORDERS.map(order => [...order].map(id => {
    const candidate = candidates.find(item => item.id === id);
    if (!candidate) throw new Error(`Missing CIT candidate: ${id}`);
    return candidate;
  }));
}

export const CIT_QUESTION = "당신은 이 모양의 보석을 가져갔습니까?";
