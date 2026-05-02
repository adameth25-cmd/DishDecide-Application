// Application State
const state = {
  currentView: 'home-view',
  budget: {
    limit: 0,
    spent: 0
  },
  favorites: [],
  expenseHistory: [],
  behavior: {
    usageCount: 0,
    mealsEaten: 0,
    preferredDiet: null,
    preferredBudget: null
  },
  avatar: 'S',
  recFlow: {
    step: 0,
    diet: null,
    time: null,
    budget: null,
    group: null
  },
  currentRecommendation: null
};

// Enhanced Dish Database with Sample Data
const dishes = [
  // LUNCH
  { id: 'd1', name: "Shiro", time: "Lunch", type: "Fasting", budgetCat: "Moderate", group: "Individual", image: "images/Lunch/shiro.jpg", description: "A spicy chickpea stew served with injera.", location: "G1 (All Coffee's)", price: 120, phone: "0979242252", why: "Perfect quick and affordable lunch packed with plant-based protein for your afternoon classes." },
  { id: 'd2', name: "Beyaynetu", time: "Lunch", type: "Fasting", budgetCat: "Medium", group: "Individual", image: "images/Lunch/beyaynetu.jpg", description: "Mixed vegetarian platter with different stews.", location: "KK Green (All Coffee's)", price: 150, phone: "0931394233", why: "Offers a variety of nutrients and flavors without breaking the bank. Great medium choice." },
  { id: 'd3', name: "Misir Wat", time: "Lunch", type: "Fasting", budgetCat: "Moderate", group: "Individual", image: "images/Lunch/misir wat.jpg", description: "Spicy red lentil stew.", location: "KK Yellow (All Coffee's)", price: 120, phone: "0915353335", why: "Rich in fiber and flavor, keeping you full longer on a tight budget." },
  { id: 'd4', name: "Gomen", time: "Lunch", type: "Fasting", budgetCat: "Moderate", group: "Individual", image: "images/Lunch/gomen.jpg", description: "Collard greens cooked with spices.", location: "Teachers Coffee", price: 120, phone: "No Delivery", why: "Light, healthy, and extremely budget-friendly." },

  // DINNER
  { id: 'd5', name: "Doro Wat", time: "Dinner", type: "Non-Fasting", budgetCat: "Special", group: "Group", image: "images/Dinning/doro wot.jpg", description: "Rich chicken stew served with eggs.", location: "Teachers & Kibnesh Coffee", price: 260, phone: "No Delivery", why: "A rich, classic meal meant to be shared. Perfect special treat for a group dinner." },
  { id: 'd6', name: "Kitfo", time: "Dinner", type: "Non-Fasting", budgetCat: "Special", group: "Group", image: "images/Dinning/kitfo.jpg", description: "Minced beef with butter and spices.", location: "Teachers & Kibnesh Coffee", price: 350, phone: "No Delivery", why: "Premium dining experience to share with friends after a long week." },
  { id: 'd7', name: "Tibs", time: "Dinner", type: "Non-Fasting", budgetCat: "Special", group: "Individual", image: "images/Dinning/tibs-injera-served-siga.jpg", description: "Fried meat with vegetables and spices.", location: "Teachers & Kibnesh Coffee", price: 350, phone: "No Delivery", why: "Satisfying protein-heavy dinner that fits well into a special daily budget." },
  { id: 'd8', name: "Tere Siga", time: "Dinner", type: "Non-Fasting", budgetCat: "Special", group: "Group", image: "images/Dinning/tere-siga.jpg", description: "Raw meat served traditionally.", location: "G1 (All Coffee's)", price: 350, phone: "0979242252", why: "A cultural staple best enjoyed in groups as a high-end dinner choice." },

  // SNACKS
  { id: 'd9', name: "Sambusa", time: "Snacks", type: "Fasting", budgetCat: "Simple", group: "Individual", image: "images/Snacks/crispiness of sambusa.jpg", description: "Crispy pastry filled with lentils.", location: "KK Green (All Coffee's)", price: 30, phone: "0931394233", why: "Quick, cheap, and crispy. The perfect bite between lectures." },
  { id: 'd10', name: "Dabo Kolo", time: "Snacks", type: "Fasting", budgetCat: "Simple", group: "Group", image: "images/Snacks/dabo-lolo.jpg", description: "Small crunchy snack pieces.", location: "Mini Market", price: 90, phone: "No Delivery", why: "Great for munching on during group study sessions." },
  { id: 'd11', name: "Fatira", time: "Snacks", type: "Non-Fasting", budgetCat: "Simple", group: "Individual", image: "images/Snacks/fatira.jpg", description: "Flatbread with egg and honey.", location: "Teachers & Kibnesh Coffee", price: 60, phone: "No Delivery", why: "Sweet and savory combo to give you a solid energy boost." },
  { id: 'd12', name: "Cuisine", time: "Snacks", type: "Non-Fasting", budgetCat: "Medium", group: "Individual", image: "https://images.unsplash.com/photo-1606851094655-b25cb8a48b08?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Special delicious campus cuisine.", location: "Workers & Kibnesh Coffee", price: 170, phone: "No Delivery", why: "A special snack for when you want something unique." },

  // BREAKFAST
  { id: 'd13', name: "Firfir", time: "Breakfast", type: "Fasting", budgetCat: "Moderate", group: "Individual", image: "images/Breakfast/fir-fir-shredded-injera.jpg", description: "Shredded injera mixed with spicy sauce.", location: "KK Yellow (All Coffee's)", price: 110, phone: "0915353335", why: "Classic, hearty breakfast that is easy on the wallet." },
  { id: 'd14', name: "Chechebsa", time: "Breakfast", type: "Non-Fasting", budgetCat: "Moderate", group: "Individual", image: "images/Breakfast/himbasha-tender.jpg", description: "Traditional breakfast dish with butter.", location: "Workers, Kibnesh, Teachers", price: 100, phone: "No Delivery", why: "Warm and buttery start to your day to keep your energy high." },
  { id: 'd15', name: "Kik Alicha", time: "Breakfast", type: "Fasting", budgetCat: "Moderate", group: "Individual", image: "images/Breakfast/kik alicha.jpg", description: "Mild split pea stew.", location: "Workers, Kibnesh, Teachers", price: 120, phone: "No Delivery", why: "Mild, comforting, and great for digestion in the morning." },
  
  // EXTRA SAMPLE DATA to enrich
  { id: 'd16', name: "Spicy Harvest Bowl", time: "Lunch", type: "Non-Fasting", budgetCat: "Medium", group: "Individual", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Quinoa, roasted sweet potatoes, kale, and spicy dressing.", location: "Quad Cafe", price: 145, phone: "0911000015", why: "Fits your medium budget, satisfies your spice craving, and gives high sustenance." },
  { id: 'd17', name: "Pasta Bolognese", time: "Dinner", type: "Non-Fasting", budgetCat: "Medium", group: "Individual", image: "https://images.unsplash.com/photo-1621996316584-610e1f416558?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Classic pasta with rich meat sauce.", location: "Italian Corner", price: 110, phone: "0911000016", why: "A hearty and filling medium-priced dinner." }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  
  // Track usage
  state.behavior.usageCount++;
  saveData();

  setupNavigation();
  setupEventListeners();
  renderExploreGrid();
  updateBudgetUI();
  updateFavoritesUI();
  updateSmartInsights();
  
  // New Initializers
  updateGreeting();
  updateAvatarUI();
});

// Load from LocalStorage
function loadData() {
  const savedBudget = localStorage.getItem('dd_budget');
  if (savedBudget) state.budget = JSON.parse(savedBudget);

  const savedFavs = localStorage.getItem('dd_favs');
  if (savedFavs) state.favorites = JSON.parse(savedFavs);

  const savedBehavior = localStorage.getItem('dd_behavior');
  if (savedBehavior) state.behavior = JSON.parse(savedBehavior);

  const savedAvatar = localStorage.getItem('dd_avatar');
  if (savedAvatar) state.avatar = savedAvatar;

  const savedHistory = localStorage.getItem('dd_expense_history');
  if (savedHistory) state.expenseHistory = JSON.parse(savedHistory);
}

// Save to LocalStorage
function saveData() {
  localStorage.setItem('dd_budget', JSON.stringify(state.budget));
  localStorage.setItem('dd_favs', JSON.stringify(state.favorites));
  localStorage.setItem('dd_behavior', JSON.stringify(state.behavior));
  localStorage.setItem('dd_avatar', state.avatar);
  localStorage.setItem('dd_expense_history', JSON.stringify(state.expenseHistory));
}

// Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.innerText = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3000);
}

// Navigation Logic
function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active state
      navItems.forEach(n => {
        if(n.dataset.target === item.dataset.target) n.classList.add('active');
        else n.classList.remove('active');
      });

      // Switch view
      const target = item.dataset.target;
      document.querySelectorAll('.view').forEach(view => {
        if(view.id === target) view.classList.add('active');
        else view.classList.remove('active');
      });

      state.currentView = target;
      
      if(target === 'budget-view') updateBudgetUI();
      if(target === 'saved-view') updateFavoritesUI();
    });
  });
}

// Event Listeners
function setupEventListeners() {
  // Recommendation Flow
  document.getElementById('btn-get-recommendation').addEventListener('click', startRecommendation);
  document.getElementById('btn-close-rec').addEventListener('click', closeRecommendation);
  document.getElementById('btn-rec-next').addEventListener('click', nextRecStep);
  document.getElementById('btn-rec-back').addEventListener('click', prevRecStep);

  // Result Actions
  document.getElementById('btn-try-another').addEventListener('click', () => {
    document.getElementById('result-card-container').classList.add('hidden');
    startRecommendation();
  });

  document.getElementById('btn-i-ate-this').addEventListener('click', () => {
    if(!state.currentRecommendation) return;
    
    // Add to spent
    state.budget.spent += state.currentRecommendation.price;
    
    // Record expense history
    state.expenseHistory.unshift({
      name: state.currentRecommendation.name,
      price: state.currentRecommendation.price,
      time: state.currentRecommendation.time,
      date: new Date().toISOString()
    });

    // Update behavior
    state.behavior.mealsEaten++;
    
    saveData();
    updateBudgetUI();
    updateGreeting();
    showToast(`Added ${state.currentRecommendation.price} ETB to your expenses.`);
    document.getElementById('result-card-container').classList.add('hidden');
  });

  document.getElementById('btn-add-favorite').addEventListener('click', () => {
    if(!state.currentRecommendation) return;
    toggleFavorite(state.currentRecommendation.id);
  });

  // Budget
  document.getElementById('btn-save-budget').addEventListener('click', () => {
    const val = parseInt(document.getElementById('budget-input').value);
    if(isNaN(val) || val <= 0) return showToast('Please enter a valid amount');
    state.budget.limit = val;
    saveData();
    updateBudgetUI();
    showToast('Budget updated successfully!');
  });

  // Search
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    searchResults.innerHTML = '';
    
    if(val.length > 0) {
      const matches = dishes.filter(d => d.name.toLowerCase().includes(val));
      if(matches.length > 0) {
        matches.forEach(match => {
          let imgSrc = match.image;
          if(imgSrc.startsWith('images/') && !imgSrc.includes('http')) {
             imgSrc = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=60";
          }
          const item = document.createElement('div');
          item.className = 'search-result-item';
          item.innerHTML = `
            <img class="search-result-img" src="${imgSrc}" alt="${match.name}">
            <div class="search-result-info">
              <span class="search-result-name">${match.name}</span>
              <span class="search-result-price">${match.price} ETB</span>
            </div>
          `;
          item.addEventListener('click', () => {
            searchResults.classList.add('hidden');
            searchInput.value = '';
            showLoading(() => showResult(match));
          });
          searchResults.appendChild(item);
        });
        searchResults.classList.remove('hidden');
      } else {
        searchResults.classList.add('hidden');
      }
    } else {
      searchResults.classList.add('hidden');
    }
  });

  // Notifications
  const notifBtns = document.querySelectorAll('.btn-notification');
  notifBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!("Notification" in window)) {
        showToast("This browser does not support desktop notification");
      } else if (Notification.permission === "granted") {
        sendSmartInsightNotification();
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") sendSmartInsightNotification();
        });
      }
    });
  });

  // Quick Filters
  const applyQuickFilter = (category) => {
    // switch to explore view
    document.querySelectorAll('.nav-item[data-target="explore-view"]')[0].click();
    const grid = document.getElementById('explore-grid');
    grid.innerHTML = '';
    const filtered = dishes.filter(d => d.budgetCat === category);
    filtered.forEach(dish => {
      grid.innerHTML += createMealCard(dish);
    });
    if(filtered.length === 0) {
       grid.innerHTML = `<div class="empty-state"><i class="ph ph-mask-sad"></i><p>No ${category} meals found.</p></div>`;
    }
  };

  document.getElementById('btn-filter-moderate').addEventListener('click', () => applyQuickFilter('Moderate'));
  document.getElementById('btn-filter-medium').addEventListener('click', () => applyQuickFilter('Medium'));
  document.getElementById('btn-filter-special').addEventListener('click', () => applyQuickFilter('Special'));

  // Avatar Listeners
  const avatarElements = ['desktop-sidebar-avatar', 'mobile-header-avatar', 'desktop-header-avatar'];
  avatarElements.forEach(id => {
    const el = document.getElementById(id);
    if(el) {
      el.addEventListener('click', () => {
        document.getElementById('avatar-modal').classList.remove('hidden');
        renderAvatarSelection();
      });
    }
  });

  document.getElementById('btn-close-avatar').addEventListener('click', () => {
    document.getElementById('avatar-modal').classList.add('hidden');
  });

  document.querySelectorAll('.avatar-option').forEach(opt => {
    opt.addEventListener('click', (e) => {
      const selected = e.target.getAttribute('data-avatar');
      state.avatar = selected;
      saveData();
      updateAvatarUI();
      renderAvatarSelection();
      showToast('Avatar updated!');
      setTimeout(() => {
        document.getElementById('avatar-modal').classList.add('hidden');
      }, 300);
    });
  });
}

// Notifications logic
function sendSmartInsightNotification() {
  const hour = new Date().getHours();
  let mealTime = "Snacks";
  if(hour >= 6 && hour < 11) mealTime = "Breakfast";
  else if(hour >= 11 && hour < 16) mealTime = "Lunch";
  else if(hour >= 16 && hour < 22) mealTime = "Dinner";
  
  const possible = dishes.filter(d => d.time === mealTime);
  const dish = possible.length > 0 ? possible[Math.floor(Math.random() * possible.length)] : dishes[0];
  
  new Notification("DishDecide Insight 🍽️", {
    body: `It's ${mealTime} time! We recommend ${dish.name} for ${dish.price} ETB.`,
    icon: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
  });
}

// Smart Insights Logic
function updateSmartInsights() {
  const cheapMeals = dishes.filter(d => d.budgetCat === 'Simple');
  const cheapMeal = cheapMeals.length > 0 ? cheapMeals[Math.floor(Math.random() * cheapMeals.length)] : dishes[0];
  
  const trendingMeal = dishes[Math.floor(Math.random() * dishes.length)];
  
  const groupMeals = dishes.filter(d => d.group === 'Group' && d.budgetCat === 'Special');
  const groupMeal = groupMeals.length > 0 ? groupMeals[Math.floor(Math.random() * groupMeals.length)] : dishes[0];

  const setupInsightCard = (id, meal, fallbackImg) => {
    let imgSrc = meal.image;
    if(imgSrc.startsWith('images/') && !imgSrc.includes('http')) imgSrc = fallbackImg;
    document.getElementById(`${id}-img`).src = imgSrc;
    document.getElementById(`${id}-desc`).innerText = meal.name;
    document.getElementById(`${id}-price`).innerText = `${meal.price} ETB`;
    
    document.getElementById(id).onclick = () => {
      showLoading(() => showResult(meal));
    };
  };

  setupInsightCard('insight-cheap', cheapMeal, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=60');
  setupInsightCard('insight-trending', trendingMeal, 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=60');
  setupInsightCard('insight-groups', groupMeal, 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=60');
}

// --- RECOMMENDATION ENGINE ---

function startRecommendation() {
  state.recFlow = { step: 1, diet: null, time: null, budget: null, group: null };
  document.getElementById('rec-modal').classList.remove('hidden');
  updateRecUI();
}

function closeRecommendation() {
  document.getElementById('rec-modal').classList.add('hidden');
}

window.selectRec = function(key, value) {
  state.recFlow[key] = value;
  
  // Visually select
  const stepDiv = document.getElementById(`rec-step-${state.recFlow.step}`);
  stepDiv.querySelectorAll('.option-card').forEach(card => {
    if(card.getAttribute('onclick').includes(`'${value}'`)) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
  });

  document.getElementById('btn-rec-next').disabled = false;
};

function nextRecStep() {
  if (state.recFlow.step < 4) {
    state.recFlow.step++;
    updateRecUI();
  } else {
    // Finish Flow
    closeRecommendation();
    showLoading(() => {
      calculateRecommendation();
    });
  }
}

function prevRecStep() {
  if (state.recFlow.step > 1) {
    state.recFlow.step--;
    updateRecUI();
  }
}

function updateRecUI() {
  const s = state.recFlow.step;
  
  // Update Steps
  for(let i=1; i<=4; i++) {
    const el = document.getElementById(`rec-step-${i}`);
    if(i === s) el.classList.remove('hidden');
    else el.classList.add('hidden');

    const dot = document.getElementById(`dot-${i}`);
    if(i === s) dot.classList.add('active');
    else dot.classList.remove('active');
  }

  // Buttons
  const backBtn = document.getElementById('btn-rec-back');
  const nextBtn = document.getElementById('btn-rec-next');

  if(s === 1) backBtn.classList.add('hidden');
  else backBtn.classList.remove('hidden');

  // Disable next if not selected
  let currentSelection;
  if(s === 1) currentSelection = state.recFlow.diet;
  if(s === 2) currentSelection = state.recFlow.time;
  if(s === 3) currentSelection = state.recFlow.budget;
  if(s === 4) currentSelection = state.recFlow.group;

  nextBtn.disabled = !currentSelection;
  
  // Clear visual selection if moving forward/backward without selection
  if(!currentSelection) {
    document.getElementById(`rec-step-${s}`).querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
  }
}

function calculateRecommendation() {
  const { time, diet, budget, group } = state.recFlow;

  // Track behavior
  if (diet) state.behavior.preferredDiet = diet;
  if (budget) state.behavior.preferredBudget = budget;
  saveData();
  updateGreeting();

  // Smart matching logic with fallbacks
  let filtered = dishes.filter(d => 
    d.time === time && d.type === diet && d.budgetCat === budget && d.group === group
  );

  // Fallbacks
  if(filtered.length === 0) filtered = dishes.filter(d => d.time === time && d.type === diet && d.budgetCat === budget);
  if(filtered.length === 0) filtered = dishes.filter(d => d.time === time && d.type === diet);
  if(filtered.length === 0) filtered = dishes.filter(d => d.time === time);
  if(filtered.length === 0) filtered = dishes; // absolute fallback

  // Pick random from best matches
  const result = filtered[Math.floor(Math.random() * filtered.length)];
  showResult(result);
}

function showLoading(callback) {
  document.getElementById('loading-overlay').classList.remove('hidden');
  setTimeout(() => {
    document.getElementById('loading-overlay').classList.add('hidden');
    callback();
  }, 1500);
}

function showResult(dish) {
  state.currentRecommendation = dish;
  
  // Populate UI
  document.getElementById('res-image').src = dish.image;
  // If no image provided locally, use placeholder
  document.getElementById('res-image').onerror = function() {
    this.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  };
  
  document.getElementById('res-name').innerText = dish.name;
  document.getElementById('res-price').innerText = `${dish.price} ETB`;
  document.getElementById('res-location').innerText = dish.location;
  document.getElementById('res-phone').innerText = dish.phone;
  document.getElementById('res-why').innerText = dish.why || `This meal is a great choice for your ${dish.time.toLowerCase()}!`;

  // Render Tags
  const tagsContainer = document.getElementById('res-tags');
  tagsContainer.innerHTML = '';
  [dish.budgetCat, dish.type, dish.time].forEach(t => {
    if(t) tagsContainer.innerHTML += `<span class="tag">${t}</span>`;
  });

  // Favorite Button State
  const favBtn = document.getElementById('btn-add-favorite');
  if(state.favorites.includes(dish.id)) {
    favBtn.innerHTML = `<i class="ph-fill ph-heart" style="color:var(--primary)"></i> Saved`;
  } else {
    favBtn.innerHTML = `<i class="ph ph-heart"></i> Add to Favorites`;
  }

  document.getElementById('result-card-container').classList.remove('hidden');
  
  // Smooth scroll
  document.getElementById('result-card-container').scrollIntoView({ behavior: 'smooth', block: 'center' });
}


// --- BUDGET SYSTEM ---

function updateBudgetUI() {
  const limit = state.budget.limit;
  const spent = state.budget.spent;
  
  // Dashboard Updates
  document.getElementById('dash-limit-text').innerText = `Limit: ${limit} ETB`;
  document.getElementById('dash-used-text').innerText = `Used: ${spent} ETB`;
  
  const remaining = limit - spent;
  document.getElementById('dash-remaining').innerText = `${remaining > 0 ? remaining : 0} ETB`;
  
  // Daily Suggestion (Assuming 30 days month, roughly)
  const daily = limit > 0 ? Math.round(remaining / 30) : 0;
  document.getElementById('dash-daily').innerText = `${daily > 0 ? daily : 0} ETB`;

  const percentage = limit > 0 ? (spent / limit) * 100 : 0;
  const progress = document.getElementById('dash-progress');
  progress.style.width = `${Math.min(percentage, 100)}%`;
  
  const warningBox = document.getElementById('budget-warning');
  const warningText = document.getElementById('budget-warning-text');

  if(percentage > 90) {
    progress.classList.add('danger');
    warningBox.classList.remove('hidden');
    warningText.innerText = "Critical: You are extremely close to exceeding your budget!";
  } else if (percentage > 75) {
    progress.classList.add('danger');
    warningBox.classList.remove('hidden');
    warningText.innerText = `Warning: You've used ${Math.round(percentage)}% of your budget.`;
  } else {
    progress.classList.remove('danger');
    warningBox.classList.add('hidden');
  }

  // Budget Page Updates
  if(limit > 0) {
    document.getElementById('budget-input').value = limit;
    
    const detailsCard = document.getElementById('budget-details-card');
    detailsCard.classList.remove('hidden');

    // Build history rows HTML
    let historyHTML = '';
    if (state.expenseHistory.length === 0) {
      historyHTML = `<div class="history-empty"><i class="ph ph-receipt"></i><p>No expenses logged yet.</p></div>`;
    } else {
      historyHTML = state.expenseHistory.map((entry, i) => {
        const d = new Date(entry.date);
        const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        return `
          <div class="history-row">
            <div class="history-info">
              <span class="history-name">${entry.name}</span>
              <span class="history-meta">${entry.time} &bull; ${dateStr} at ${timeStr}</span>
            </div>
            <span class="history-price">-${entry.price} ETB</span>
          </div>
        `;
      }).join('');
    }

    detailsCard.innerHTML = `
      <h3>Current Cycle Overview</h3>
      <div class="budget-stats mt-md">
        <div class="stat">
          <span class="label">Total Spent</span>
          <span class="value">${spent} ETB</span>
        </div>
        <div class="stat right">
          <span class="label">Remaining</span>
          <span class="value accent">${remaining} ETB</span>
        </div>
      </div>
      <div class="btn-row mt-md">
        <button class="outline-btn" onclick="resetExpenses()"><i class="ph ph-arrow-counter-clockwise"></i> Reset Expenses</button>
        <button class="outline-btn danger-btn" onclick="resetBudget()"><i class="ph ph-trash"></i> Reset Budget</button>
      </div>

      <div class="history-section">
        <div class="history-header">
          <h3><i class="ph-fill ph-clock-counter-clockwise"></i> Expense History</h3>
          <button class="text-btn clear-btn" onclick="clearHistory()"><i class="ph ph-broom"></i> Clear History</button>
        </div>
        <div class="history-list">${historyHTML}</div>
      </div>
    `;
  }
}

window.resetExpenses = function() {
  state.budget.spent = 0;
  saveData();
  updateBudgetUI();
  showToast('Expenses reset to 0.');
}

window.resetBudget = function() {
  state.budget.limit = 0;
  state.budget.spent = 0;
  saveData();
  updateBudgetUI();
  const detailsCard = document.getElementById('budget-details-card');
  if (detailsCard) detailsCard.classList.add('hidden');
  document.getElementById('budget-input').value = '';
  showToast('Budget cleared.');
}

window.clearHistory = function() {
  state.expenseHistory = [];
  saveData();
  updateBudgetUI();
  showToast('Expense history cleared.');
}


// --- EXPLORE & FAVORITES ---

function renderExploreGrid() {
  const grid = document.getElementById('explore-grid');
  grid.innerHTML = '';
  dishes.forEach(dish => {
    grid.innerHTML += createMealCard(dish);
  });
}

function updateFavoritesUI() {
  const grid = document.getElementById('favorites-grid');
  const empty = document.getElementById('favorites-empty');
  
  grid.innerHTML = '';
  
  if(state.favorites.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
  } else {
    grid.classList.remove('hidden');
    empty.classList.add('hidden');
    
    state.favorites.forEach(id => {
      const dish = dishes.find(d => d.id === id);
      if(dish) grid.innerHTML += createMealCard(dish);
    });
  }
}

function createMealCard(dish) {
  const isFav = state.favorites.includes(dish.id);
  const favIcon = isFav ? 'ph-fill ph-heart' : 'ph ph-heart';
  const favColor = isFav ? 'color: var(--primary)' : '';

  let imgSrc = dish.image;
  // Fallback for missing local images
  if(imgSrc.startsWith('images/') && !imgSrc.includes('http')) {
     // We will let the browser try to load it. If we want a reliable fallback for cards:
     imgSrc = `onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'"`
  }

  return `
    <div class="meal-card">
      <img src="${dish.image}" alt="${dish.name}" ${imgSrc}>
      <div class="meal-card-body">
        <div class="meal-card-title">
          <span>${dish.name}</span>
          <span class="meal-card-price">${dish.price} ETB</span>
        </div>
        <p class="meal-card-desc">${dish.description}</p>
        <div class="action-buttons" style="margin-top:auto; margin-bottom:0;">
          <button class="outline-btn btn-full" onclick="toggleFavorite('${dish.id}')">
            <i class="${favIcon}" style="${favColor}"></i> ${isFav ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  `;
}

window.toggleFavorite = function(id) {
  const index = state.favorites.indexOf(id);
  if(index > -1) {
    state.favorites.splice(index, 1);
    showToast('Removed from favorites');
  } else {
    state.favorites.push(id);
    showToast('Added to favorites');
  }
  saveData();
  
  // Re-render UI based on current view
  if(state.currentView === 'saved-view') updateFavoritesUI();
  if(state.currentView === 'explore-view') renderExploreGrid();
  
  // Update result card button if it's the current recommendation
  if(state.currentRecommendation && state.currentRecommendation.id === id) {
    const favBtn = document.getElementById('btn-add-favorite');
    if(state.favorites.includes(id)) {
      favBtn.innerHTML = `<i class="ph-fill ph-heart" style="color:var(--primary)"></i> Saved`;
    } else {
      favBtn.innerHTML = `<i class="ph ph-heart"></i> Add to Favorites`;
    }
  }
}

// --- PERSONALIZATION & AVATAR ---

function updateAvatarUI() {
  const avatarElements = ['desktop-sidebar-avatar', 'mobile-header-avatar', 'desktop-header-avatar'];
  
  avatarElements.forEach(id => {
    const el = document.getElementById(id);
    if(el) {
      el.innerText = state.avatar;
    }
  });
}

function renderAvatarSelection() {
  document.querySelectorAll('.avatar-option').forEach(opt => {
    if(opt.getAttribute('data-avatar') === state.avatar) {
      opt.classList.add('selected');
    } else {
      opt.classList.remove('selected');
    }
  });
}

function updateGreeting() {
  const b = state.behavior;
  const titleEl = document.getElementById('welcome-text');
  const subEl = document.getElementById('welcome-subtext');
  
  if(!titleEl || !subEl) return;

  // Fade out for smooth transition
  titleEl.style.opacity = '0';
  subEl.style.opacity = '0';

  setTimeout(() => {
    let greeting = "Welcome back, Student <span class=\"wave\">👋</span>";
    
    if (b.mealsEaten >= 5 && state.budget.limit > 0 && state.budget.spent <= state.budget.limit) {
      greeting = "You're great at saving money lately 👏";
    } else if (b.preferredDiet === 'Fasting') {
      greeting = "Fasting mode on — we've got you 🌱";
    } else if (b.preferredBudget === 'Simple') {
      greeting = "Welcome back, budget master 💰";
    } else if (b.usageCount > 5 && b.mealsEaten === 0) {
      greeting = "Exploring new meals again? Nice 😄";
    } else if (b.usageCount % 3 === 0) {
      greeting = "Hungry again? Let's find something great 🍽️";
    }

    titleEl.innerHTML = greeting;
    
    if (b.mealsEaten > 0) {
      subEl.innerText = `You've logged ${b.mealsEaten} meal${b.mealsEaten > 1 ? 's' : ''} so far.`;
    } else {
      subEl.innerText = "Smart Campus Food Assistant";
    }

    // Fade back in
    titleEl.style.opacity = '1';
    subEl.style.opacity = '1';
  }, 300);
}