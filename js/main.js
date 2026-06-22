import { fetchAllCountries, fetchBorderCountries } from './api.js';
import { renderCountries, renderLoading, renderError, showDetailModal, renderLoadMoreButton } from './render.js';

// Application State Variables
let allCountriesData = [];
let filteredCountries = [];
let currentPage = 1;
const ITEMS_PER_PAGE = 12;

const searchInput = document.getElementById('search-input');
const regionFilter = document.getElementById('region-filter');
const closeModalBtn = document.getElementById('close-modal');
const modal = document.getElementById('detail-modal');

async function initApp() {
    renderLoading();
    try {
        allCountriesData = await fetchAllCountries();
        filteredCountries = [...allCountriesData];
        displayPage(1, false);
    } catch (error) {
        renderError(initApp);
    }
}

// Logic to parse chunks of arrays for layout pagination
function displayPage(page, append = false) {
    currentPage = page;
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    
    const pageData = filteredCountries.slice(startIndex, endIndex);
    
    renderCountries(pageData, append, handleCardClick);
    
    const hasMore = endIndex < filteredCountries.length;
    renderLoadMoreButton(hasMore, () => {
        displayPage(currentPage + 1, true);
    });
}

// Array filter and search methods logic
function filterData() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedRegion = regionFilter.value.toLowerCase();

    filteredCountries = allCountriesData.filter(country => {
        const matchesSearch = country.name.toLowerCase().includes(searchTerm);
        const matchesRegion = selectedRegion === "" || country.region.toLowerCase() === selectedRegion;
        return matchesSearch && matchesRegion;
    });

    displayPage(1, false);
}

async function handleCardClick(country) {
    const borderCountries = await fetchBorderCountries(country.cca3 ? [country.cca3] : []);
    showDetailModal(country, borderCountries);
}

// Dynamic Wireup of Event Listeners
searchInput.addEventListener('input', filterData);
regionFilter.addEventListener('change', filterData);
closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
});

// Fire up the app init sequence
initApp();