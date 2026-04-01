
const firstUniqueChar=(s)=>{
    const charFrequency={}
// let chTab=[]
console.log(s[0],"s[0]")
// chTab[0]=s[0]
    s.split('').forEach(char=>{
        if(charFrequency[char]){
            charFrequency[char]++
            // chTab=null
        }else{
            charFrequency[char]=1
            // chTab=char
        }
      
          
        
    })
console.log(charFrequency,"charFrequency",chTab,"chTab")
    for(let char of s){
        if(charFrequency[char]===1){
            return char
        }
    }

    return null
}

function firstUniqueChar2(str) {
  const freq = {};
console.log('this ran')
  // Count frequency
  for (let char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }

  // Find first unique
  for (let char of str) {
    if (freq[char] === 1) {
      return char;
    }
  }

  return null;
}
// console.log(firstUniqueChar(["a","b","c","d","a","b","c"]))
console.log(firstUniqueChar("leetcode"))