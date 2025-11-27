let currentArray = [];

/**
 * Função para processar a entrada do usuário e exibir a lista original.
 */
function processInput() {
    const input = document.getElementById('inputArray').value;
    // 1. Limpar espaços e dividir por vírgula.
    // 2. Converter cada item para número e filtrar valores inválidos (NaN).
    currentArray = input.split(',')
                        .map(item => parseInt(item.trim(), 10))
                        .filter(num => !isNaN(num));

    if (currentArray.length === 0) {
        alert("Por favor, insira uma sequência válida de números.");
        document.getElementById('originalList').textContent = 'Nenhuma lista inserida.';
        document.getElementById('sortedList').textContent = 'Aguardando execução...';
        return;
    }

    document.getElementById('originalList').textContent = currentArray.join(', ');
    document.getElementById('sortedList').textContent = 'Pronto para ordenar...';
}

/**
 * Função principal para executar o algoritmo selecionado.
 * @param {string} algorithmName - Nome do algoritmo a ser executado ('bubble', 'selection', 'insertion', 'merge').
 */
function executeSort(algorithmName) {
    if (currentArray.length === 0) {
        alert("Primeiro, insira e prepare a lista.");
        return;
    }

    // Cria uma cópia da lista original para ordenar, para não modificar a lista 'original'.
    let arrayToSort = [...currentArray];
    let sortedArray;

    switch (algorithmName) {
        case 'bubble':
            sortedArray = bubbleSort(arrayToSort);
            break;
        case 'selection':
            sortedArray = selectionSort(arrayToSort);
            break;
        case 'insertion':
            sortedArray = insertionSort(arrayToSort);
            break;
        case 'merge':
            sortedArray = mergeSort(arrayToSort);
            break;
        default:
            return;
    }

    // Exibe o resultado.
    document.getElementById('sortedList').textContent = sortedArray.join(', ');
}

// ----------------------------------------------------------------------
// IMPLEMENTAÇÕES DOS ALGORITMOS DE ORDENAMENTO
// ----------------------------------------------------------------------

/**
 * Bubble Sort: Compara e troca pares adjacentes.
 * @param {number[]} arr - Array a ser ordenado.
 * @returns {number[]} O array ordenado.
 */
function bubbleSort(arr) {
    let n = arr.length;
    let swapped;
    do {
        swapped = false;
        for (let i = 0; i < n - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                // Troca arr[i] e arr[i+1]
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swapped = true;
            }
        }
        // O elemento maior na última posição está agora ordenado, então reduzimos o loop.
        n--; 
    } while (swapped);

    return arr;
}

/**
 * Selection Sort: Encontra o menor e o troca para a posição inicial não ordenada.
 * @param {number[]} arr - Array a ser ordenado.
 * @returns {number[]} O array ordenado.
 */
function selectionSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let min_idx = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }
        // Troca o elemento encontrado (menor) com o elemento na posição atual (i)
        if (min_idx !== i) {
            [arr[i], arr[min_idx]] = [arr[min_idx], arr[i]];
        }
    }
    return arr;
}

/**
 * Insertion Sort: Insere o elemento atual na sua posição correta na sublista ordenada.
 * @param {number[]} arr - Array a ser ordenado.
 * @returns {number[]} O array ordenado.
 */
function insertionSort(arr) {
    let n = arr.length;
    for (let i = 1; i < n; i++) {
        let current = arr[i]; // O elemento a ser inserido
        let j = i - 1;

        // Move os elementos da sublista ordenada que são maiores que 'current' uma posição à frente
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }
        // Insere o elemento 'current' na sua posição correta
        arr[j + 1] = current;
    }
    return arr;
}

/**
 * Merge Sort: Implementa a função de divisão e a função de intercalação.
 * @param {number[]} arr - Array a ser ordenado.
 * @returns {number[]} O array ordenado.
 */
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr; // Caso base: um array com 0 ou 1 elemento já está ordenado
    }

    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    // Recursivamente divide e ordena as metades
    const sortedLeft = mergeSort(left);
    const sortedRight = mergeSort(right);

    // Intercala (merge) as duas metades ordenadas
    return merge(sortedLeft, sortedRight);
}

/**
 * Função auxiliar para Merge Sort: Intercala duas listas ordenadas em uma única lista ordenada.
 * @param {number[]} left - Primeira sublista ordenada.
 * @param {number[]} right - Segunda sublista ordenada.
 * @returns {number[]} A lista resultante, ordenada.
 */
function merge(left, right) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;

    // Enquanto houver elementos em ambas as listas
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }

    // Adiciona os elementos restantes (se houver) de ambas as listas
    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
}