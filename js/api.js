const BASE_URL = 'https://restcountries.com/v3.1';

// Transforms raw data to clean objects without fallback values like "Unknown"
function transformCountry(country) {
    const fallbackName = country.name?.official || country.cca3 || 'Unnamed Country';
    
    return {
        name: country.name?.common || fallbackName,
        officialName: country.name?.official || fallbackName,
        flag: country.flags?.svg || country.flags?.png || '',
        population: country.population ? country.population.toLocaleString() : '0',
        region: country.region || 'Global',
        capital: country.capital && country.capital.length > 0 ? country.capital[0] : 'N/A',
        cca3: country.cca3 || ''
    };
}

// Fetches all entries from the endpoint
export async function fetchAllCountries() {
    try {
        const response = await fetch(`${BASE_URL}/all`);
        if (!response.ok) throw new Error('Failed to fetch global countries data.');
        
        const data = await response.json();
        
        // Exclude any malformed data objects missing valid names
        return data
            .map(transformCountry)
            .filter(country => country.name !== 'Unnamed Country');
    } catch (error) {
        console.error('API layer error:', error);
        throw error;
    }
}

// Utilizes Promise.all to fetch details of neighboring border codes in parallel
export async function fetchBorderCountries(borderCodes) {
    if (!borderCodes || borderCodes.length === 0) return [];
    
    try {
        const promises = borderCodes.slice(0, 3).map(code => 
            fetch(`${BASE_URL}/alpha/${code}`).then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
        );
        const results = await Promise.all(promises);
        return results.map(data => data[0]?.name?.common).filter(Boolean);
    } catch (error) {
        console.error("Parallel requests error handling borders:", error);
        return [];
    }
}