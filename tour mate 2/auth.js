// auth.js - Handles User Authentication and Saved Trips

document.addEventListener('DOMContentLoaded', () => {
    // --- MODAL AND AUTH ELEMENTS ---
    const navAuthContainer = document.getElementById('nav-auth');
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    const closeLogin = document.getElementById('close-login');
    const closeSignup = document.getElementById('close-signup');
    const showSignup = document.getElementById('show-signup-link');
    const showLogin = document.getElementById('show-login-link');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginMessage = document.getElementById('login-message');
    const signupMessage = document.getElementById('signup-message');

    // --- DATABASE SIMULATION using localStorage ---
    // Get users from localStorage or initialize an empty array
    const getUsers = () => JSON.parse(localStorage.getItem('tourmate_users')) || [];
    // Get trips from localStorage or initialize an empty object
    const getTrips = () => JSON.parse(localStorage.getItem('tourmate_saved_trips')) || {};

    const getCurrentUser = () => sessionStorage.getItem('tourmate_currentUser');

    const saveUsers = (users) => localStorage.setItem('tourmate_users', JSON.stringify(users));
    const saveTrips = (trips) => localStorage.setItem('tourmate_saved_trips', JSON.stringify(trips));
    
    // --- CORE FUNCTIONS ---

    const signUp = (username, password) => {
        const users = getUsers();
        if (users.find(user => user.username === username)) {
            signupMessage.textContent = 'Username already exists.';
            signupMessage.style.color = 'red';
            return;
        }
        users.push({ username, password });
        saveUsers(users);
        signupMessage.textContent = 'Signup successful! Please log in.';
        signupMessage.style.color = 'green';
        setTimeout(() => {
            signupModal.style.display = 'none';
            loginModal.style.display = 'block';
        }, 1500);
    };

    const login = (username, password) => {
        const users = getUsers();
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            sessionStorage.setItem('tourmate_currentUser', username);
            loginMessage.textContent = 'Login successful!';
            loginMessage.style.color = 'green';
            setTimeout(() => {
                loginModal.style.display = 'none';
                updateNav();
                window.location.reload(); // Reload to update UI elements like "Save Trip"
            }, 1000);
        } else {
            loginMessage.textContent = 'Invalid username or password.';
            loginMessage.style.color = 'red';
        }
    };

    const logout = () => {
        sessionStorage.removeItem('tourmate_currentUser');
        updateNav();
        // Redirect to home page after logout to avoid being on a protected page
        if(window.location.pathname.includes('mytrips.html')) {
            window.location.href = 'index.html';
        }
    };
    
    window.saveTrip = (tripData) => {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            alert('Please log in to save your trip!');
            return;
        }
        const trips = getTrips();
        if (!trips[currentUser]) {
            trips[currentUser] = [];
        }
        // Add a unique ID and timestamp to the trip
        const newTrip = { ...tripData, id: Date.now(), savedOn: new Date().toISOString() };
        trips[currentUser].push(newTrip);
        saveTrips(trips);
        
        // Provide user feedback
        const saveBtn = document.getElementById('save-trip-btn');
        if(saveBtn) {
            saveBtn.textContent = 'Trip Saved! ✔';
            saveBtn.disabled = true;
            saveBtn.style.backgroundColor = '#28a745';
        }
    };
    
    // --- UI UPDATES ---

    const updateNav = () => {
        if (!navAuthContainer) return;
        
        const currentUser = getCurrentUser();
        if (currentUser) {
            navAuthContainer.innerHTML = `
                <li><a href="mytrips.html">My Trips</a></li>
                <li><a href="#" id="logout-btn">Logout (${currentUser})</a></li>
            `;
            document.getElementById('logout-btn').addEventListener('click', (e) => {
                e.preventDefault();
                logout();
            });
        } else {
            navAuthContainer.innerHTML = `
                <li><a href="#" id="login-link">Login</a></li>
                <li><a href="#" id="signup-link" class="btn-nav-signup">Sign Up</a></li>
            `;
            document.getElementById('login-link').addEventListener('click', (e) => {
                e.preventDefault();
                loginModal.style.display = 'block';
            });
            document.getElementById('signup-link').addEventListener('click', (e) => {
                e.preventDefault();
                signupModal.style.display = 'block';
            });
        }
    };

    // --- EVENT LISTENERS ---
    
    if (loginModal) {
        closeLogin.onclick = () => loginModal.style.display = 'none';
        showSignup.onclick = (e) => {
            e.preventDefault();
            loginModal.style.display = 'none';
            signupModal.style.display = 'block';
        };
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            const username = loginForm.username.value;
            const password = loginForm.password.value;
            login(username, password);
        };
    }

    if (signupModal) {
        closeSignup.onclick = () => signupModal.style.display = 'none';
        showLogin.onclick = (e) => {
            e.preventDefault();
            signupModal.style.display = 'none';
            loginModal.style.display = 'block';
        };
        signupForm.onsubmit = (e) => {
            e.preventDefault();
            const username = signupForm.username.value;
            const password = signupForm.password.value;
            const confirmPassword = signupForm['confirm-password'].value;
            if (password !== confirmPassword) {
                signupMessage.textContent = 'Passwords do not match.';
                signupMessage.style.color = 'red';
                return;
            }
            signUp(username, password);
        };
    }
    
    window.onclick = (event) => {
        if (event.target == loginModal) loginModal.style.display = "none";
        if (event.target == signupModal) signupModal.style.display = "none";
    };

    // Initialize the navigation bar on page load
    updateNav();
});