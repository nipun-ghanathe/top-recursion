function fibs(n) {
  const seq = [0, 1, 1]
  if (n <= seq.length) return seq.slice(0, n + 1)
  for (let i = n; i > 2; i--) seq.push(seq.at(-2) + seq.at(-1))
  return seq
}

function fibsRec(n) {
  if (n <= 2) return [0, 1, 1].slice(0, n + 1)
  const prevSeq = fibsRec(n - 1)
  prevSeq.push(prevSeq.at(-2) + prevSeq.at(-1))
  return prevSeq
}
