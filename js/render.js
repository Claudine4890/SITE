const contentArea = document.getElementById('content-area');
const loadMoreContainer = document.getElementById('load-more-container');
const modal = document.getElementById('detail-modal');
const modalBody = document.getElementById('modal-body');

export function renderCountries(countries, append = false, onCardClick) {
    if (!append) {
        contentArea.innerHTML = '';
    }
    
    if (countries.length === 0 && !append) {
        renderEmptyState();
        return;
    }

    let grid = contentArea.querySelector('.countries-grid');
    if (!grid) {
        grid = document.createElement('div');
        grid.className = 'countries-grid';
        contentArea.appendChild(grid);
    }

    countries.forEach(country => {
        const card = document.createElement('div');
        card.className = 'country-card';
        card.innerHTML = `
            <img src="${country.flag}" alt="Flag of ${country.name}" loading="lazy">
            <div class="country-info">
                <h3>${country.name}</h3>
                <p><strong>Population:</strong> ${country.population}</p>
                <p><strong>Region:</strong> ${country.region}</p>
                <p><strong>Capital:</strong> ${country.capital}</p>
            </div>
        `;
        card.addEventListener('click', () => onCardClick(country));
        grid.appendChild(card);
    });
}

export function renderLoadMoreButton(show, onClickAction) {
    loadMoreContainer.innerHTML = '';
    if (show) {
        const button = document.createElement('button');
        button.className = 'load-more-btn';
        button.innerText = 'Load More';
        button.addEventListener('click', onClickAction);
        loadMoreContainer.appendChild(button);
    }
}

export function renderLoading() {
    contentArea.innerHTML = '<div class="loading">Loading data, please wait...</div>';
    loadMoreContainer.innerHTML = '';
}

export function renderError(onRetry) {
    contentArea.innerHTML = `
        <div class="error-state">
            <p>Something went wrong while fetching data.</p>
            <button id="retry-btn" class="retry-btn">Retry</button>
        </div>
    `;
    loadMoreContainer.innerHTML = '';
    document.getElementById('retry-btn').addEventListener('click', onRetry);
}

function renderEmptyState() {
    contentArea.innerHTML = '<div class="empty-state">No countries match your search criteria.</div>';
    loadMoreContainer.innerHTML = '';
}

export function showDetailModal(country, borders) {
    modalBody.innerHTML = `
        <img src="${country.flag}" alt="${country.name}" style="width:100%; border-radius:4px;">
        <h2>${country.name}</h2>
        <p><strong>Official Name:</strong> ${country.officialName}</p>
        <p><strong>Capital:</strong> ${country.capital}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Population:</strong> ${country.population}</p>
        <p><strong>Borders:</strong> ${borders.length > 0 ? borders.join(', ') : 'None (Island)'}</p>
    `;
    modal.classList.remove('hidden');
}