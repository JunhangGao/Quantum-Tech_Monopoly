// 测试时可以传入固定的随机函数，让骰子的结果可预测。
export function rollDie(random = Math.random) {
  return 1 + Math.floor(random() * 6);
}

export function shuffle(items, random = Math.random) {
  const deck = [...items];
  // 从后往前，每次和前面（含自己）的随机位置交换。
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
