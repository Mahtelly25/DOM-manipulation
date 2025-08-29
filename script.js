let diseaseName = ''; 
let diseaseDescription = ''; 

const diseaseInput = document.getElementById('diseaseInput');
const searchButton = document.getElementById('searchButton');
const diseaseNameOutput = document.getElementById('diseaseNameOutput');
const diseaseDescriptionOutput = document.getElementById('diseaseDescriptionOutput');


function getDiseaseInfo(name) {
    if (name.toLowerCase() === 'malaria') {
        return 'Malaria is a mosquito-borne infectious disease affecting humans and other animals. It is caused by parasitic protozoans.';
    } else if (name.toLowerCase() === 'diabetes') {
        return 'Diabetes is a chronic, metabolic disease characterized by elevated levels of blood glucose (or blood sugar).';
    } else if (name.toLowerCase() === 'influenza') {
        return 'Influenza, commonly known as the flu, is an infectious disease caused by an influenza virus.';
    } else {
        return 'Information not available for this disease. Please try another common disease name.';
    }
}

function toTitleCase(str) {
    if (!str) return '';
    return str.replace(/\w\S*/g, function(txt) {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
}

function calculateAverage(numbers) {
    if (numbers.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum / numbers.length;
}

console.log('--- Function Examples ---');
console.log(`Formatted "malaria": ${toTitleCase('malaria')}`);
const prevalenceRates = [10.5, 12.0, 9.8, 11.2];
console.log(`Average prevalence rate: ${calculateAverage(prevalenceRates)}%`);

const commonDiseases = ['malaria', 'diabetes', 'influenza', 'hypertension', 'asthma'];
let found = false;
for (let i = 0; i < commonDiseases.length; i++) {
    if (commonDiseases[i] === 'influenza') {
        console.log(`Found "influenza" at index ${i}.`);
        found = true;
        break; 
    }
}

const diseaseListDiv = document.createElement('div');
diseaseListDiv.innerHTML = '<h3>Common Diseases:</h3>';
const diseaseList = document.createElement('ul');
commonDiseases.forEach(disease => {
    const listItem = document.createElement('li');
    listItem.textContent = toTitleCase(disease);
    diseaseList.appendChild(listItem);
});
diseaseListDiv.appendChild(diseaseList);

searchButton.addEventListener('click', () => {
    // Get user input 
    diseaseName = diseaseInput.value;
    
    // Use the function to get the description
    diseaseDescription = getDiseaseInfo(diseaseName);

    // Use the function to format the name
    diseaseNameOutput.textContent = toTitleCase(diseaseName);
    diseaseDescriptionOutput.textContent = diseaseDescription;
});

const mainSection = document.querySelector('main');
mainSection.appendChild(diseaseListDiv);

const toggleButton = document.createElement('button');
toggleButton.textContent = 'Toggle Disease List';
mainSection.insertBefore(toggleButton, diseaseListDiv); 

toggleButton.addEventListener('click', () => {
    diseaseListDiv.classList.toggle('hidden');
    
});













