function findEvenNumbers() {
    const input = document.getElementById('numberInput').value;
    
    const numbers = input.split(',').map(num => parseInt(num.trim()));
    
    const evenNumbers = numbers.filter(num => num % 2 === 0);
    
    showResults(numbers, evenNumbers);
}

function showResults(allNums, evenNums) {
    document.getElementById('allNumbers').innerHTML = `${allNums.join(', ')}`;
    document.getElementById('evenNumbers').innerHTML = `${evenNums.join(', ')}`;
}