// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('search-form');
    const inputShow = document.getElementById('input-show');
    const submitButton = document.getElementById('submit-data');
    const showContainer = document.querySelector('.show-container');

    // Handle form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault(); // Prevent default form submission
        
        const query = inputShow.value.trim();
        
        if (!query) {
            alert('Please enter a search term');
            return;
        }

        await fetchShows(query);
    });

    async function fetchShows(query) {
        try {
            const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`;
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            displayShows(data);
        } catch (error) {
            console.error('Error fetching shows:', error);
            showContainer.innerHTML = '<p>Error fetching shows. Please try again.</p>';
        }
    }

    function displayShows(shows) {
        // Clear previous search results
        showContainer.innerHTML = '';

        if (shows.length === 0) {
            showContainer.innerHTML = '<p>No shows found. Try a different search term.</p>';
            return;
        }

        // Create show-data elements for each show
        shows.forEach(item => {
            const show = item.show;
            
            // Create the show-data div
            const showDataDiv = document.createElement('div');
            showDataDiv.className = 'show-data';
            
            // Create the show template
            showDataDiv.innerHTML = `
                <img src="${show.image && show.image.medium ? show.image.medium : 'https://via.placeholder.com/210x295?text=No+Image'}" alt="${show.name}">
                <div class="show-info">
                    <h1>${show.name}</h1>
                    ${show.summary ? show.summary : '<p>No summary available</p>'}
                </div>
            `;
            
            // Add the show-data element to the show-container
            showContainer.appendChild(showDataDiv);
        });
    }
});
