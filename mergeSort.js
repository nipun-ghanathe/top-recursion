function smerge(arr1, arr2) {
  const merged = []

  let i = 0
  let j = 0

  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) merged.push(arr1[i++])
    else merged.push(arr2[j++])
  }

  while (i < arr1.length) merged.push(arr1[i++])
  while (j < arr2.length) merged.push(arr2[j++])

  return merged
}

function mergeSort(arr) {
  const len = arr.length
  if (len <= 1) return arr
  const mid = Math.floor(len / 2)
  return smerge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)))
}
