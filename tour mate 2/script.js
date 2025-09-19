// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    // This is our "database" of destinations.
    const destinations = [
        {
            name: 'Goa',
            description: 'Famous for its beaches, nightlife, and Portuguese architecture.',
            image: 'image copy 3.png',
            avgPerDayCost: 2500, // Average cost per person per day in ₹
        },
        {
            name: 'Manali',
            description: 'A Himalayan resort town, popular for adventure sports and mountain views.',
            image: 'image copy 4.png',
            avgPerDayCost: 2000,
        },
        {
            name: 'Kerala',
            description: 'Known for its palm-lined beaches, backwaters, and Ayurvedic resorts.',
            image: 'image copy 2.png',
            avgPerDayCost: 3000,
        },
        {
            name: 'Hampi',
            description: 'A UNESCO World Heritage site with ancient ruins of the Vijayanagara Empire.',
            image: 'image copy.png',
            avgPerDayCost: 1500,
        },
        {
            name: 'Jaipur',
            description: 'The "Pink City," known for its stunning forts, palaces, and vibrant markets.',
            image: 'image.png',
            avgPerDayCost: 2200,
        }
    ];

    // This is our "database" for trip plans with specific recommendations.
    const tripPlans = {
        goa: {
            low: {
                stay: { description: "Budget guesthouses or hostels near Anjuna or Palolem.", costPercent: 40 },
                food: { description: "Shacks on the beach and local Goan eateries.", costPercent: 35 },
                activities: { description: "Relax on the beaches, explore Old Goa's churches, visit the flea market.", costPercent: 20 },
                misc: { description: "Local transport (scooter rental) and miscellaneous expenses.", costPercent: 5 },
                recommendations: {
                    hotels: ["The Funky Monkey Hostel", "Woke Hostel", "Pappi Chulo"],
                    restaurants: ["Curlies Beach Shack", "Britto's", "Vinayak Family Restaurant"],
                    sightseeing: ["Anjuna Flea Market", "Basilica of Bom Jesus", "Palolem Beach"]
                }
            },
            medium: {
                stay: { description: "Mid-range hotels or boutique resorts in Calangute or Baga.", costPercent: 45 },
                food: { description: "A mix of beach shacks and popular restaurants.", costPercent: 30 },
                activities: { description: "Water sports, visit Dudhsagar Falls, explore Panjim city.", costPercent: 20 },
                misc: { description: "Taxi rentals and shopping.", costPercent: 5 },
                recommendations: {
                    hotels: ["Acron Waterfront Resort", "The Park Calangute", "Estrela Do Mar Beach Resort"],
                    restaurants: ["Pousada by the Beach", "Fisherman's Wharf", "Thalassa"],
                    sightseeing: ["Dudhsagar Falls trip", "Fontainhas (Latin Quarter)", "Scuba diving at Grande Island"]
                }
            },
            high: {
                stay: { description: "Luxury resorts or private villas in South Goa.", costPercent: 50 },
                food: { description: "Fine dining restaurants and exclusive beach clubs.", costPercent: 25 },
                activities: { description: "Private yacht trips, casino nights, spa and wellness retreats.", costPercent: 20 },
                misc: { description: "Luxury car rentals and high-end shopping.", costPercent: 5 },
                recommendations: {
                    hotels: ["The Leela Goa", "Taj Exotica Resort & Spa", "Alila Diwa Goa"],
                    restaurants: ["The Black Sheep Bistro", "A Reverie", "Olive Bar and Kitchen"],
                    sightseeing: ["Private yacht cruise", "Deltin Royale Casino", "Kayaking in backwaters"]
                }
            }
        },
        manali: {
            low: {
                stay: { description: "Hostels or budget hotels in Old Manali.", costPercent: 35 },
                food: { description: "Local dhabas and cafes in Old Manali.", costPercent: 40 },
                activities: { description: "Hike to Jogini Falls, visit Hadimba Temple, explore the Mall Road.", costPercent: 20 },
                misc: { description: "Local bus travel and small souvenirs.", costPercent: 5 },
                recommendations: {
                    hotels: ["Zostel Manali", "Moustache Hostel", "Drifter's Inn & Cafe"],
                    restaurants: ["The Lazy Dog Lounge", "Cafe 1947", "Johnson's Cafe"],
                    sightseeing: ["Hadimba Devi Temple", "Manu Temple", "Jogini Falls Trek"]
                }
            },
            medium: {
                stay: { description: "Comfortable hotels with mountain views.", costPercent: 40 },
                food: { description: "Good restaurants serving local and international cuisine.", costPercent: 30 },
                activities: { description: "Day trip to Solang Valley for paragliding, visit Vashisht Hot Springs.", costPercent: 25 },
                misc: { description: "Bike rental or local taxi.", costPercent: 5 },
                recommendations: {
                    hotels: ["The Manali Inn", "Snow Valley Resorts", "Apple Country Resorts"],
                    restaurants: ["IL Forno", "Casa Bella Vista", "Mount View Restaurant"],
                    sightseeing: ["Solang Valley (Paragliding)", "Vashisht Temple & Hot Springs", "Rohtang Pass (by permit)"]
                }
            },
            high: {
                stay: { description: "Luxury resorts or cottages with premium amenities.", costPercent: 50 },
                food: { description: "High-end restaurants with scenic views.", costPercent: 25 },
                activities: { description: "Private cab to Rohtang Pass, skiing or snowboarding (in season), guided treks.", costPercent: 20 },
                misc: { description: "Private vehicle for the entire trip.", costPercent: 5 },
                recommendations: {
                    hotels: ["The Himalayan", "Manuallaya - The Resort Spa", "Larisa Resort Manali"],
                    restaurants: ["La Plage", "The Johnson's Cafe & Hotel (Fine Dining)", "Renaissance Italian & Mexican"],
                    sightseeing: ["Private guided trek to Hampta Pass", "Heli-Skiing", "Atal Tunnel exploration"]
                }
            }
        },
        default: { // A generic plan for destinations not explicitly defined
             low: {
                stay: { description: "Focus on budget-friendly guesthouses and hostels.", costPercent: 40 },
                food: { description: "Enjoy local street food and small, family-run restaurants.", costPercent: 35 },
                activities: { description: "Explore public parks, free museums, and local markets on foot.", costPercent: 20 },
                misc: { description: "Public transport and small entry fees.", costPercent: 5 },
                recommendations: {
                    hotels: ["Check online for top-rated local hostels", "Family-run guesthouses"],
                    restaurants: ["Ask locals for the best street food spots", "Try a 'thali' for a complete meal"],
                    sightseeing: ["Visit the main public square", "Explore the oldest part of the city"]
                }
            },
            medium: {
                stay: { description: "Choose comfortable 3-star hotels or well-rated homestays.", costPercent: 45 },
                food: { description: "Dine at a mix of local eateries and mid-range restaurants.", costPercent: 30 },
                activities: { description: "Hire a local guide for a day, take part in popular tourist activities.", costPercent: 20 },
                misc: { description: "Use ride-sharing apps or auto-rickshaws.", costPercent: 5 },
                recommendations: {
                    hotels: ["Look for 3-star hotels in the city center", "Verified homestays on travel sites"],
                    restaurants: ["Popular local cafes", "Restaurants with good online reviews"],
                    sightseeing: ["Main historical monuments", "Cultural shows or performances"]
                }
            },
            high: {
                stay: { description: "Indulge in luxury hotels or boutique resorts.", costPercent: 50 },
                food: { description: "Experience fine dining and exclusive culinary tours.", costPercent: 25 },
                activities: { description: "Book private tours, unique experiences like helicopter rides or special workshops.", costPercent: 20 },
                misc: { description: "Hire a private car and driver.", costPercent: 5 },
                 recommendations: {
                    hotels: ["5-star international hotel chains", "Boutique heritage hotels"],
                    restaurants: ["Fine-dining restaurants", "Chef's table experiences"],
                    sightseeing: ["Private guided tours", "Exclusive access to attractions"]
                }
            }
        }
    };

    // --- ELEMENT SELECTORS ---
    const plannerForm = document.getElementById('ai-planner-form');
    const resultsContainer = document.getElementById('ai-results-container');
    const totalBudgetInput = document.getElementById('total-budget');
    const tripDaysInput = document.getElementById('trip-days');
    const tripPersonsInput = document.getElementById('trip-persons'); // New selector
    
    // --- EVENT LISTENERS ---
    plannerForm.addEventListener('submit', handleFormSubmit);
    resultsContainer.addEventListener('click', handleResultsClick);

    // --- FUNCTIONS ---

    function handleFormSubmit(e) {
        e.preventDefault();
        const totalBudget = parseFloat(totalBudgetInput.value);
        const tripDays = parseInt(tripDaysInput.value, 10);
        const numPersons = parseInt(tripPersonsInput.value, 10); // New input

        // Updated validation
        if (isNaN(totalBudget) || isNaN(tripDays) || isNaN(numPersons) || totalBudget <= 0 || tripDays <= 0 || numPersons <= 0) {
            resultsContainer.innerHTML = `<p style="color: red; text-align: center;">Please enter valid numbers for all fields.</p>`;
            return;
        }
        
        // --- UPDATED CALCULATION ---
        const perPersonPerDayBudget = totalBudget / (tripDays * numPersons);
        
        const suggestedDestinations = destinations.filter(dest => perPersonPerDayBudget >= dest.avgPerDayCost * 0.8);
        displaySuggestions(suggestedDestinations, perPersonPerDayBudget);
    }

    function handleResultsClick(e) {
        if (e.target.classList.contains('btn-create-plan')) {
            const destinationName = e.target.dataset.destination;
            const perPersonPerDayBudget = parseFloat(e.target.dataset.budget);
            
            // Read all values from form for the summary
            const totalBudget = parseFloat(totalBudgetInput.value);
            const tripDays = parseInt(tripDaysInput.value, 10);
            const numPersons = parseInt(tripPersonsInput.value, 10);
            
            displayTripPlan(destinationName, perPersonPerDayBudget, totalBudget, tripDays, numPersons);
        }
        if (e.target.classList.contains('btn-back')) {
            plannerForm.requestSubmit();
        }
    }
    
    function displaySuggestions(suggested, perPersonPerDayBudget) {
        if (suggested.length === 0) {
            resultsContainer.innerHTML = `<p style="text-align: center;">Sorry, no destinations match your budget. Try increasing your budget or duration.</p>`;
            return;
        }

        // Updated agent message
        let suggestionsHTML = `
            <div class="agent-message">
                <div class="agent-avatar"><i class="fas fa-robot"></i></div>
                <div class="message-content">
                    <p>Great! Based on a daily budget of roughly <strong>₹${Math.round(perPersonPerDayBudget).toLocaleString()} per person</strong>, here are some destinations you might love. Which one would you like a plan for?</p>
                </div>
            </div>`;

        suggestionsHTML += suggested.map(dest => `
            <div class="suggestion-card" style="display: flex; gap: 20px; margin-bottom: 20px; background: #f9f9f9; border-radius: 8px; padding: 15px;">
                <img src="${dest.image}" alt="${dest.name}" style="width: 150px; height: 120px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1;">
                    <h4 style="margin: 0 0 5px;">${dest.name}</h4>
                    <p style="font-size: 14px; color: #666; margin: 0 0 15px;">${dest.description}</p>
                    <button class="btn btn-primary btn-create-plan" 
                            data-destination="${dest.name}" 
                            data-budget="${perPersonPerDayBudget}"
                            style="padding: 8px 15px; font-size: 14px; border-radius: 6px;">
                        Create Plan
                    </button>
                </div>
            </div>
        `).join('');
        resultsContainer.innerHTML = suggestionsHTML;
    }

    /**
     * --- UPDATED FUNCTION ---
     * Displays a detailed trip plan with per-person budget breakdown and recommendations.
     */
    function displayTripPlan(destinationName, perPersonPerDayBudget, totalBudget, tripDays, numPersons) {
        const budgetCategory = getBudgetCategory(perPersonPerDayBudget);
        const destinationKey = destinationName.toLowerCase();
        const plan = tripPlans[destinationKey] ? tripPlans[destinationKey][budgetCategory] : tripPlans.default[budgetCategory];

        if (!plan) {
            resultsContainer.innerHTML = `<p>Sorry, something went wrong. Could not generate a plan.</p>`;
            return;
        }

        const createRecsHTML = (title, items) => {
            if (!items || items.length === 0) return '';

            const itemsHTML = items.map(item => {
                // Create a dynamic search URL based on the category
                let bookingUrl = 'https://www.google.com/search?q=';
                if (title.includes('Hotel')) {
                    bookingUrl += `book+hotel+${encodeURIComponent(item)}`;
                } else if (title.includes('Restaurant')) {
                    bookingUrl += `${encodeURIComponent(item)}+reservations`;
                } else { // For 'Sightseeing' and other activities
                    bookingUrl += `book+activity+${encodeURIComponent(item)}`;
                }

                return `
                    <li>
                        <span class="item-name">${item}</span>
                        <a href="${bookingUrl}" target="_blank" class="btn-book-now">
                            Book Now <i class="fas fa-external-link-alt"></i>
                        </a>
                    </li>
                `;
            }).join('');

            return `<div class="recommendations"><h4>${title}</h4><ul>${itemsHTML}</ul></div>`;
        };
        
        const createCategoryHTML = (icon, title, category) => {
            const dailyCostPerPerson = Math.round(perPersonPerDayBudget * (category.costPercent / 100));
            return `
                <div class="planner-category">
                    <h3><i class="fas ${icon}" style="color: #4CAF50; width: 25px;"></i> ${title}</h3>
                    <div class="category-details">
                        <p class="category-description">${category.description}</p>
                        <div class="category-cost">
                            <strong>₹${dailyCostPerPerson.toLocaleString()}</strong>
                            <span>/ day / person</span>
                        </div>
                    </div>
                </div>`;
        };
        
        const planHTML = `
            <style>
                .planner-category { border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 15px; }
                .category-details { display: flex; justify-content: space-between; align-items: flex-start; }
                .category-description { flex-basis: 70%; margin: 0; }
                .category-cost { text-align: right; white-space: nowrap; padding-left: 10px;}
                .category-cost strong { font-size: 1.1em; color: #2c3e50; }
                .category-cost span { font-size: 0.8em; color: #666; display: block;}
                .recommendations-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 20px; }
                .recommendations { background-color: #f9f9f9; padding: 15px; border-radius: 8px; }
                .recommendations h4 { margin-top: 0; border-bottom: 2px solid #ddd; padding-bottom: 5px; }
                .recommendations ul { list-style-type: none; padding-left: 0; margin: 10px 0 0; }
                .recommendations li { margin-bottom: 8px; font-size: 14px; }
                .recommendations li::before { content: '✓'; color: #4CAF50; margin-right: 8px; }
            </style>

            <div class="agent-message">
                <div class="agent-avatar"><i class="fas fa-robot"></i></div>
                <div class="message-content">
                    <p>Excellent choice! Here is a sample <strong>${budgetCategory} budget</strong> plan for <strong>${destinationName}</strong> with specific recommendations.</p>
                </div>
            </div>
            
            <div class="planner-summary" style="background: #eaf4ff; padding: 15px; border-radius: 8px; margin-top: 20px; display: flex; justify-content: space-around; flex-wrap: wrap; gap: 15px; text-align: center;">
                <div><strong>Total Budget:</strong> ₹${totalBudget.toLocaleString()}</div>
                <div><strong>Travelers:</strong> ${numPersons}</div>
                <div><strong>Duration:</strong> ${tripDays} Days</div>
                <div><strong>Budget:</strong> ₹${Math.round(perPersonPerDayBudget).toLocaleString()} / person / day</div>
            </div>
            
            <div class="planner-results" style="margin-top: 20px;">
                ${createCategoryHTML('fa-hotel', 'Accommodation', plan.stay)}
                ${createCategoryHTML('fa-utensils', 'Food & Dining', plan.food)}
                ${createCategoryHTML('fa-hiking', 'Activities & Sightseeing', plan.activities)}
            </div>
            
            <div class="recommendations-grid">
                ${createRecsHTML('Hotel Suggestions', plan.recommendations.hotels)}
                ${createRecsHTML('Restaurant Suggestions', plan.recommendations.restaurants)}
                ${createRecsHTML('Sightseeing Suggestions', plan.recommendations.sightseeing)}
            </div>
            
            <button class="btn btn-back" style="margin-top: 30px; background: #6c757d; color: white; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer;">
                <i class="fas fa-arrow-left"></i> Back to Suggestions
            </button>
        `;
        resultsContainer.innerHTML = planHTML;
    }

    /**
     * Determines the budget category ('low', 'medium', 'high') based on per-day spending.
     */
    function getBudgetCategory(perDayBudget) {
        if (perDayBudget < 2000) {
            return 'low';
        } else if (perDayBudget >= 2000 && perDayBudget < 3500) {
            return 'medium';
        } else {
            return 'high';
        }
    }
});
/**
     * --- UPDATED FUNCTION ---
     * Displays a detailed trip plan and a dedicated "Save Trip" section below.
     */
    function displayTripPlan(destinationName, perPersonPerDayBudget, totalBudget, tripDays, numPersons) {
        const budgetCategory = getBudgetCategory(perPersonPerDayBudget);
        const destinationKey = destinationName.toLowerCase();
        const plan = tripPlans[destinationKey] ? tripPlans[destinationKey][budgetCategory] : tripPlans.default[budgetCategory];

        if (!plan) {
            resultsContainer.innerHTML = `<p>Sorry, something went wrong. Could not generate a plan.</p>`;
            return;
        }

        const tripDataToSave = {
            destinationName,
            perPersonPerDayBudget,
            totalBudget,
            tripDays,
            numPersons,
            budgetCategory,
            planDetails: plan
        };

        const createRecsHTML = (title, items) => {
            if (!items || items.length === 0) return '';
            const itemsHTML = items.map(item => {
                let bookingUrl = 'https://www.google.com/search?q=';
                if (title.includes('Hotel')) {
                    bookingUrl += `book+hotel+${encodeURIComponent(item)}`;
                } else if (title.includes('Restaurant')) {
                    bookingUrl += `${encodeURIComponent(item)}+reservations`;
                } else {
                    bookingUrl += `book+activity+${encodeURIComponent(item)}`;
                }
                return `
                    <li>
                        <span class="item-name">${item}</span>
                        <a href="${bookingUrl}" target="_blank" class="btn-book-now">
                            Book Now <i class="fas fa-external-link-alt"></i>
                        </a>
                    </li>`;
            }).join('');
            return `<div class="recommendations"><h4>${title}</h4><ul>${itemsHTML}</ul></div>`;
        };
        
        const createCategoryHTML = (icon, title, category) => {
            const dailyCostPerPerson = Math.round(perPersonPerDayBudget * (category.costPercent / 100));
            return `
                <div class="planner-category">
                    <h3><i class="fas ${icon}" style="color: #4CAF50; width: 25px;"></i> ${title}</h3>
                    <div class="category-details">
                        <p class="category-description">${category.description}</p>
                        <div class="category-cost">
                            <strong>₹${dailyCostPerPerson.toLocaleString()}</strong>
                            <span>/ day / person</span>
                        </div>
                    </div>
                </div>`;
        };
        
        // Check user login status to create the appropriate save section content
        const currentUser = sessionStorage.getItem('tourmate_currentUser');
        let saveSectionHTML = '';
        if (currentUser) {
            saveSectionHTML = `
                <button id="save-trip-btn" class="btn btn-primary" style="background: #4CAF50; border-color: #4CAF50;">
                    <i class="fas fa-save"></i> Save My Trip
                </button>
                <p class="save-trip-note">Save this itinerary to your profile to view it later!</p>
            `;
        } else {
            saveSectionHTML = `
                <p class="save-trip-note">
                    <a href="#" id="login-for-save">Log in</a> to save this trip to your profile.
                </p>
            `;
        }

        const planHTML = `
            <style>
                .planner-category { border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 15px; }
                .category-details { display: flex; justify-content: space-between; align-items: flex-start; }
                .category-description { flex-basis: 70%; margin: 0; }
                .category-cost { text-align: right; white-space: nowrap; padding-left: 10px;}
                .category-cost strong { font-size: 1.1em; color: #2c3e50; }
                .category-cost span { font-size: 0.8em; color: #666; display: block;}
                .recommendations-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 20px; }
                .recommendations { background-color: #f9f9f9; padding: 15px; border-radius: 8px; }
                .recommendations h4 { margin-top: 0; border-bottom: 2px solid #ddd; padding-bottom: 5px; }
            </style>

            <div class="agent-message">
                <div class="agent-avatar"><i class="fas fa-robot"></i></div>
                <div class="message-content">
                    <p>Excellent choice! Here is a sample <strong>${budgetCategory} budget</strong> plan for <strong>${destinationName}</strong>.</p>
                </div>
            </div>
            
            <div class="planner-summary" style="background: #eaf4ff; padding: 15px; border-radius: 8px; margin-top: 20px; display: flex; justify-content: space-around; flex-wrap: wrap; gap: 15px; text-align: center;">
                <div><strong>Total Budget:</strong> ₹${totalBudget.toLocaleString()}</div>
                <div><strong>Travelers:</strong> ${numPersons}</div>
                <div><strong>Duration:</strong> ${tripDays} Days</div>
                <div><strong>Budget:</strong> ₹${Math.round(perPersonPerDayBudget).toLocaleString()} / person / day</div>
            </div>
            
            <div class="planner-results" style="margin-top: 20px;">
                ${createCategoryHTML('fa-hotel', 'Accommodation', plan.stay)}
                ${createCategoryHTML('fa-utensils', 'Food & Dining', plan.food)}
                ${createCategoryHTML('fa-hiking', 'Activities & Sightseeing', plan.activities)}
            </div>
            
            <div class="recommendations-grid">
                ${createRecsHTML('Hotel Suggestions', plan.recommendations.hotels)}
                ${createRecsHTML('Restaurant Suggestions', plan.recommendations.restaurants)}
                ${createRecsHTML('Sightseeing Suggestions', plan.recommendations.sightseeing)}
            </div>
            
            <div class="planner-actions" style="margin-top: 30px;">
                <button class="btn btn-back" style="background: #6c757d; color: white; padding: 10px 20px; border: none; border-radius: 6px; cursor: pointer;">
                    <i class="fas fa-arrow-left"></i> Back to Suggestions
                </button>
            </div>

            <div class="save-trip-section">
                ${saveSectionHTML}
            </div>
        `;
        resultsContainer.innerHTML = planHTML;

        // Add event listeners for the new buttons
        if (currentUser) {
            document.getElementById('save-trip-btn').addEventListener('click', () => {
                window.saveTrip(tripDataToSave);
            });
        } else {
            document.getElementById('login-for-save').addEventListener('click', (e) => {
                e.preventDefault();
                // This assumes your login modal can be triggered by a link with id="login-link"
                const loginLink = document.getElementById('login-link');
                if (loginLink) loginLink.click();
            });
        }
    }
    document.addEventListener('DOMContentLoaded', () => {

    // ... (keep all your existing JS code for the planner, etc.)

    // --- NEW: Vehicle Rentals Section Logic ---
    const rentalsForm = document.getElementById('rentals-form');
    if (rentalsForm) {
        const toggleButtons = rentalsForm.querySelectorAll('.toggle-btn');
        let selectedVehicleType = 'Bikes'; // Default selection

        toggleButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                toggleButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to the clicked button
                button.classList.add('active');
                // Store the selected vehicle type
                selectedVehicleType = button.dataset.type;
            });
        });

        rentalsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const location = document.getElementById('pickup-location').value;
            const pickupDate = document.getElementById('pickup-date').value;
            
            if (location && pickupDate) {
                alert(`Searching for ${selectedVehicleType} rentals in ${location} from ${pickupDate}...`);
                // In a real application, you would now make an API call.
            } else {
                alert('Please fill in all the fields.');
            }
        });
    }

});