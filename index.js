// Available stories data
const availableStories = {
    "I am Marie Curie": {
        url: "one.html",
        description: "The inspiring story of Marie Curie"
    },
    "I Am a Bear Cub!": {
        url: "histoires-enfants.html",
        description: "A bear cub's adventure in the forest"
    },
    "The Ants and The Grasshopper": {
        url: "bedtime-stories.html",
        description: "A classic fable about hard work"
    },
    "Lily, the Bravest Girl": {
        url: "nos-petites-histoires.html",
        description: "Lily overcomes her fears"
    },
    "I'm a Baby Bat": {
        url: "magic-stories.html",
        description: "A baby bat learns about the world"
    },
    "The Owl and the Grasshopper": {
        url: "star-tales.html",
        description: "A wise owl teaches a grasshopper"
    }
};

// Add scroll animation effect
const fadeIns = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});
fadeIns.forEach((fadeIn) => {
    observer.observe(fadeIn);
});

// Add a story to favorites (Improved with validation)
function addToFavorites(title, url) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    if (!availableStories[title]) {
        alert('This story is not available in the list!');
        return;
    }

    const existingIndex = favorites.findIndex(fav => fav.title === title);

    if (existingIndex === -1) {
        favorites.unshift({
            title,
            url,
            description: availableStories[title].description
        });
        alert(`"${title}" has been added to favorites successfully!`);
    } else {
        const [existingStory] = favorites.splice(existingIndex, 1);
        favorites.unshift(existingStory);
        alert(`"${title}" is already in favorites and has been moved to the top!`);
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    displayFavorites();
}

// Display favorite stories (Improved)
function displayFavorites() {
    const favoritesContainer = document.getElementById('favorites-container');
    if (!favoritesContainer) return;

    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favoritesContainer.innerHTML = '';

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `
            <div class="col-span-full text-center py-8">
                <p class="text-gray-700">No favorite stories yet.</p>
                <p class="text-sm text-gray-500 mt-2">Click the ⭐ button on any story to add it here</p>
            </div>
        `;
        return;
    }

    favorites.forEach((favorite, index) => {
        const storyElement = document.createElement('div');
        storyElement.className = 'bg-white rounded-lg shadow-md p-4 hover:scale-105 transition-all duration-300 relative';

        const numberSpan = document.createElement('span');
        numberSpan.className = 'text-yellow-500 text-xl mr-2';
        numberSpan.textContent = `${index + 1}.`;

        const contentDiv = document.createElement('div');

        const titleEl = document.createElement('h3');
        titleEl.className = 'text-xl font-semibold mb-1';
        titleEl.textContent = favorite.title;

        const descEl = document.createElement('p');
        descEl.className = 'text-sm text-gray-600 mb-3';
        descEl.textContent = favorite.description;

        const btnGroup = document.createElement('div');
        btnGroup.className = 'flex space-x-2';

        const readBtn = document.createElement('a');
        readBtn.href = favorite.url;
        readBtn.className = 'inline-block bg-blue-500 text-white py-1 px-3 rounded text-sm hover:bg-blue-600';
        readBtn.textContent = 'Read Story';

        const removeBtn = document.createElement('button');
        removeBtn.className = 'inline-block bg-red-100 text-red-500 py-1 px-3 rounded text-sm hover:bg-red-200';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => {
            removeFromFavorites(favorite.title);
        });

        btnGroup.appendChild(readBtn);
        btnGroup.appendChild(removeBtn);

        contentDiv.appendChild(titleEl);
        contentDiv.appendChild(descEl);
        contentDiv.appendChild(btnGroup);

        const row = document.createElement('div');
        row.className = 'flex items-start';
        row.appendChild(numberSpan);
        row.appendChild(contentDiv);

        storyElement.appendChild(row);
        favoritesContainer.appendChild(storyElement);
    });
}

// Remove story from favorites
function removeFromFavorites(title) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const updatedFavorites = favorites.filter(fav => fav.title !== title);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    displayFavorites();
    alert(`"${title}" has been removed from favorites`);
}

// Comments management
const commentForm = document.getElementById('commentForm');
const commentsList = document.getElementById('commentsList');

function loadComments() {
    if (!commentsList) return;

    const comments = JSON.parse(localStorage.getItem('comments')) || [];
    commentsList.innerHTML = '';

    if (comments.length === 0) {
        commentsList.innerHTML = '<p class="text-gray-500 text-center py-4">No comments yet.</p>';
    } else {
        comments.forEach(comment => {
            displayComment(comment.username, comment.comment);
        });
    }
}

function displayComment(username, commentText) {
    const commentDiv = document.createElement('div');
    commentDiv.className = 'border border-gray-200 p-4 rounded-lg bg-white shadow-sm mb-3';
    commentDiv.innerHTML = `
        <div class="flex items-center mb-2">
            <span class="w-8 h-8 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center font-bold">
                ${username.charAt(0).toUpperCase()}
            </span>
            <span class="font-bold text-blue-500 mr-2">${username}</span>
        </div>
        <p class="text-gray-700">${commentText}</p>
    `;
    commentsList.appendChild(commentDiv);
}

function saveComment(username, commentText) {
    const comments = JSON.parse(localStorage.getItem('comments')) || [];
    comments.push({ username, comment: commentText });
    localStorage.setItem('comments', JSON.stringify(comments));
}

if (commentForm) {
    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const comment = document.getElementById('comment').value.trim();

        if (username && comment) {
            displayComment(username, comment);
            saveComment(username, comment);
            commentForm.reset();
        }
    });
}

// Initialize the page on load
document.addEventListener('DOMContentLoaded', () => {
    displayFavorites();
    loadComments();

    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            const url = btn.getAttribute('data-url');
            addToFavorites(title, url);
        });
    });
});
