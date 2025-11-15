// -------- DATA --------
const posts = [
  {
    id: 1,
    title: "Sunset Secrets at Tannirbhavi Beach",
    author: "Aditi Rao",
    authorRole: "Blogger",
    date: "2025-10-02",
    category: "Beaches",
    destination: "Tannirbhavi Beach",
    tags: ["sunset", "beach", "photography"],
    excerpt: "Golden skies, calm waters and the quiet charm of Tannirbhavi in the evening.",
    content: `
      Tannirbhavi Beach is one of Kudla's most peaceful evening spots. 
      Reach before 5:30 pm to walk along the tree-lined path, enjoy the cool sea breeze,
      and grab a plate of spicy bajji from the local stalls.
      <br><br>
      Tip: Walk towards the less crowded far end of the beach for uninterrupted sunset views 
      and some great photo spots. Carry a light shawl – the breeze gets chilly after dark.
    `,
    image: "https://images.pexels.com/photos/189349/pexels-photo-189349.jpeg"
  },
  {
    id: 2,
    title: "Temple Trails: Kadri, Mangaladevi & More",
    author: "Guide Prasad",
    authorRole: "Guide",
    date: "2025-09-18",
    category: "Culture & Heritage",
    destination: "Kadri & Mangaladevi",
    tags: ["culture", "temples", "history"],
    excerpt: "A half-day itinerary to explore Kudla's spiritual and historical side.",
    content: `
      Start your morning at Kadri Manjunatheshwara Temple, famous for its ancient bronze idols
      and hilltop views. Later, visit Mangaladevi Temple, which gives Kudla its name 'Mangaluru'.
      <br><br>
      Dress modestly, carry water, and avoid peak afternoon heat. Most temples are welcoming,
      but always follow local customs – remove footwear, avoid loud conversations, and switch 
      your phone to silent mode.
    `,
    image: "https://images.pexels.com/photos/208774/pexels-photo-208774.jpeg"
  },
  {
    id: 3,
    title: "Street Food Crawl: Goli Baje, Gadbad & More",
    author: "Food Explorer Ravi",
    authorRole: "Blogger",
    date: "2025-08-25",
    category: "Food",
    destination: "Central Mangaluru",
    tags: ["food", "gadbad", "goli baje"],
    excerpt: "Taste Kudla in an evening: classic snacks and iconic desserts.",
    content: `
      Begin with crispy, fluffy goli baje at a local eatery, followed by neer dosa with spicy 
      chutneys. Finish your food trail with a tall glass of 'Gadbad' ice cream – a colourful mix
      of ice creams, jelly and fruits.
      <br><br>
      Tip: Carry cash, go with a small group to share dishes, and keep some time buffer – you'll 
      definitely want second rounds!
    `,
    image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg"
  }
];

const destinations = [
  {
    name: "Panambur Beach",
    type: "Beach",
    summary: "Popular beach with water sports, lighthouse views and vibrant festivals.",
    tips: "Visit early morning or late evening. Great for families and first-time visitors.",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.2593141678035!2d74.8003!3d12.9583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba3505f4d1933f9%3A0x90d1a8b3f0b42ab5!2sPanambur%20Beach!5e0!3m2!1sen!2sin!4v1700000000000"
  },
  {
    name: "Tannirbhavi Beach",
    type: "Beach",
    summary: "Calmer beach with tree-lined approach and stunning sunsets.",
    tips: "Carry snacks and water. Ideal for peaceful evening walks and photos.",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.070514349474!2d74.8061!3d12.9806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a1b2629ef73%3A0x35ebf50e1f14db0e!2sTannirbhavi%20Beach!5e0!3m2!1sen!2sin!4v1700000000001"
  },
  {
    name: "Kadri Manjunatheshwara Temple",
    type: "Temple",
    summary: "Historically significant temple with lush surroundings and hilltop views.",
    tips: "Best visited early morning. Respect dress code and customs.",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.51938150131!2d74.8664!3d12.9111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35a26e5f45d89%3A0x7f1f0c02a1556a2c!2sKadri%20Manjunath%20Temple!5e0!3m2!1sen!2sin!4v1700000000002"
  },
  {
    name: "Pilikula Nisargadhama",
    type: "Nature & Park",
    summary: "Eco-education centre with lake, zoo, heritage village and gardens.",
    tips: "Plan a half-day trip. Good for kids, families and nature lovers.",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.8610!2d74.913!3d12.911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba351d70c772c3f%3A0x4c7d9f0abbfa9a0f!2sPilikula%20Nisargadhama!5e0!3m2!1sen!2sin!4v1700000000003"
  }
];

const guides = [
  {
    name: "Prasad Shetty",
    initials: "PS",
    expertise: "Temple trails, culture & heritage walks.",
    bio: "Born and raised in Kudla, Prasad has been guiding travellers through temples, local markets and cultural events for 8+ years.",
    socials: {
      instagram: "@prasad_guides_kudla",
      whatsapp: "+91-98765-12345"
    },
    recommendations: [
      "Morning darshan at Kadri, breakfast at local tiffin centre.",
      "Walk through Car Street during festival season.",
      "Evening visit to Mangaladevi Temple followed by street food."
    ],
    reviews: [
      { name: "Ananya", text: "Very knowledgeable and patient. Explained every ritual clearly." },
      { name: "Rahul", text: "Perfect for first-time visitors who want culture + food tips." }
    ]
  },
  {
    name: "Nisha D’Souza",
    initials: "ND",
    expertise: "Food tours & beach sunsets.",
    bio: "Nisha curates relaxed food trails and sunset beach evenings, mixing local snacks, cafes and photo spots.",
    socials: {
      instagram: "@nisha_eats_kudla",
      whatsapp: "+91-99887-33221"
    },
    recommendations: [
      "Goli baje + filter coffee trail.",
      "Panambur beach for sunset + chaat.",
      "Night drive via port road with tea stop."
    ],
    reviews: [
      { name: "Varun", text: "Felt like exploring the city with a friend, not a guide." }
    ]
  }
];

const users = [
  { name: "Visitor 1", role: "Visitor" },
  { name: "Aditi Rao", role: "Blogger" },
  { name: "Guide Prasad", role: "Guide" }
];

const comments = {
  1: [
    { name: "Kavya", text: "Visited last month, completely agree about the peaceful vibe!", date: "2025-10-05" }
  ],
  2: [],
  3: []
};

const stories = [
  {
    name: "Manoj",
    title: "First Monsoon in Kudla",
    content: "The smell of rain on wet red soil, hot chai near the bus stand, and waves crashing harder at Panambur – monsoon in Kudla is magical."
  }
];

// -------- COMMON UTILS --------
function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

// -------- HOME PAGE --------
function initHome() {
  const featured = document.getElementById("home-featured-posts");
  const popular = document.getElementById("home-popular-destinations");
  const newsletterForm = document.getElementById("newsletter-form");

  if (featured) {
    featured.innerHTML = "";
    posts.slice(0, 3).forEach(post => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <img src="${post.image}" alt="${post.title}">
        <div class="card-meta">
          <span>${post.category}</span>
          <span>${new Date(post.date).toLocaleDateString()}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="chip-row">
          <div class="chip">${post.destination}</div>
          <div class="chip">${post.author}</div>
        </div>
      `;
      featured.appendChild(div);
    });
  }

  if (popular) {
    popular.innerHTML = "";
    destinations.slice(0, 3).forEach(dest => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <h3>${dest.name}</h3>
        <p>${dest.summary}</p>
        <div class="chip-row">
          <div class="chip">${dest.type}</div>
          <div class="chip">Local favourite</div>
        </div>
      `;
      popular.appendChild(div);
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for subscribing to Namma Kudla newsletter (demo)!");
      newsletterForm.reset();
    });
  }
}

// -------- BLOG PAGE --------
function renderPostList(list, container) {
  container.innerHTML = "";
  list.forEach(post => {
    const div = document.createElement("div");
    div.className = "card post-card";
    div.innerHTML = `
      <div class="card-meta">
        <span>${post.category}</span>
        <span>${new Date(post.date).toLocaleDateString()}</span>
      </div>
      <h3>${post.title}</h3>
      <small>By ${post.author} • ${post.authorRole} • ${post.destination}</small>
      <p>${post.excerpt}</p>
    `;
    div.addEventListener("click", () => renderPostDetail(post.id));
    container.appendChild(div);
  });
}

function renderPostDetail(id) {
  const post = posts.find(p => p.id === id);
  const detailEl = document.getElementById("post-detail");
  if (!post || !detailEl) return;

  detailEl.innerHTML = `
    <h3>${post.title}</h3>
    <div class="post-detail-meta">
      By <strong>${post.author}</strong> (${post.authorRole}) • 
      ${new Date(post.date).toLocaleDateString()} • 
      ${post.category} • ${post.destination}
    </div>
    <div class="post-content">
      ${post.content}
    </div>
    <div class="chip-row">
      ${post.tags.map(tag => `<span class="chip">#${tag}</span>`).join("")}
    </div>
    <div class="comments">
      <h4 style="font-size:0.9rem;margin-bottom:0.4rem;">Comments</h4>
      <div id="comment-list-${id}"></div>
      <form class="comment-form" data-post="${id}">
        <div class="form-row-2">
          <div>
            <label>Name</label><br>
            <input type="text" name="name" required placeholder="Your name">
          </div>
          <div>
            <label>Comment</label><br>
            <input type="text" name="text" required placeholder="Loved this post because…">
          </div>
        </div>
        <button type="submit" class="btn-small">Add Comment</button>
      </form>
    </div>
  `;
  renderComments(id);
  const form = detailEl.querySelector(".comment-form");
  form.addEventListener("submit", handleCommentSubmit);
}

function renderComments(postId) {
  const container = document.getElementById(`comment-list-${postId}`);
  if (!container) return;
  container.innerHTML = "";
  const list = comments[postId] || [];
  if (list.length === 0) {
    container.innerHTML = `<p style="font-size:0.8rem;color:var(--text-muted);">No comments yet. Be the first to share your thoughts!</p>`;
    return;
  }
  list.forEach(c => {
    const div = document.createElement("div");
    div.className = "comment-item";
    div.innerHTML = `<span>${c.name}</span> – ${c.text}`;
    container.appendChild(div);
  });
}

function handleCommentSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const postId = parseInt(form.dataset.post, 10);
  const name = form.name.value.trim();
  const text = form.text.value.trim();
  if (!name || !text) return;
  if (!comments[postId]) comments[postId] = [];
  comments[postId].push({
    name,
    text,
    date: new Date().toISOString().slice(0, 10)
  });
  form.reset();
  renderComments(postId);
  updateDashboardStats();
}

function renderSidebar() {
  const categoryListEl = document.getElementById("category-list");
  const tagListEl = document.getElementById("tag-list");
  const recentPostsEl = document.getElementById("recent-posts");

  if (categoryListEl) {
    const categories = [...new Set(posts.map(p => p.category))];
    categoryListEl.innerHTML = "";
    categories.forEach(cat => {
      const li = document.createElement("li");
      li.textContent = cat;
      li.addEventListener("click", () => {
        const filtered = posts.filter(p => p.category === cat);
        const postListEl = document.getElementById("post-list");
        if (postListEl) renderPostList(filtered, postListEl);
      });
      categoryListEl.appendChild(li);
    });
  }

  if (tagListEl) {
    const allTags = [...new Set(posts.flatMap(p => p.tags))];
    tagListEl.innerHTML = "";
    allTags.forEach(tag => {
      const span = document.createElement("span");
      span.className = "chip";
      span.textContent = `#${tag}`;
      span.addEventListener("click", () => {
        const filtered = posts.filter(p => p.tags.includes(tag));
        const postListEl = document.getElementById("post-list");
        if (postListEl) renderPostList(filtered, postListEl);
      });
      tagListEl.appendChild(span);
    });
  }

  if (recentPostsEl) {
    recentPostsEl.innerHTML = "";
    posts.slice().sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,3).forEach(post => {
      const li = document.createElement("li");
      li.textContent = post.title;
      li.addEventListener("click", () => renderPostDetail(post.id));
      recentPostsEl.appendChild(li);
    });
  }
}

function initBlog() {
  const postListEl = document.getElementById("post-list");
  if (!postListEl) return;
  renderPostList(posts, postListEl);
  renderPostDetail(posts[0].id);
  renderSidebar();

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.toLowerCase();
      const filtered = posts.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.destination.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
      renderPostList(filtered, postListEl);
    });
  }
}

// -------- DESTINATIONS PAGE --------
function initDestinations() {
  const container = document.getElementById("destination-list");
  if (!container) return;
  container.innerHTML = "";
  destinations.forEach(dest => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${dest.name}</h3>
      <div class="destination-meta">${dest.type}</div>
      <p>${dest.summary}</p>
      <p style="margin-top:0.3rem;font-size:0.85rem;color:var(--text-muted);">
        <strong>Tips:</strong> ${dest.tips}
      </p>
      <iframe class="map-embed" src="${dest.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    `;
    container.appendChild(div);
  });
}

// -------- GUIDES PAGE --------
function initGuides() {
  const container = document.getElementById("guide-list");
  if (!container) return;
  container.innerHTML = "";
  guides.forEach(guide => {
    const div = document.createElement("div");
    div.className = "card guide-card";
    div.innerHTML = `
      <div class="guide-header">
        <div class="avatar">${guide.initials}</div>
        <div>
          <strong>${guide.name}</strong><br>
          <span style="font-size:0.8rem;color:var(--text-muted);">${guide.expertise}</span>
        </div>
      </div>
      <p>${guide.bio}</p>
      <p style="font-size:0.8rem;margin-top:0.3rem;">
        <strong>Socials:</strong> Insta ${guide.socials.instagram} • WhatsApp ${guide.socials.whatsapp}
      </p>
      <div style="margin-top:0.4rem;">
        <strong style="font-size:0.85rem;">Top recommendations:</strong>
        <ul style="font-size:0.8rem;color:var(--text-muted);margin-left:1.1rem;margin-top:0.2rem;">
          ${guide.recommendations.map(r => `<li>${r}</li>`).join("")}
        </ul>
      </div>
      <div class="guide-reviews">
        <strong>Reviews:</strong>
        <ul style="margin-left:1.1rem;margin-top:0.2rem;">
          ${guide.reviews.map(r => `<li>"${r.text}" – ${r.name}</li>`).join("")}
        </ul>
      </div>
      <div style="margin-top:0.5rem;">
        <strong style="font-size:0.85rem;">Contact ${guide.name}</strong>
        <form class="guide-contact">
          <input type="text" placeholder="Your name">
          <textarea placeholder="Share your travel dates & what you need help with…"></textarea>
          <button type="button" class="btn-small">Send request (demo)</button>
        </form>
      </div>
    `;
    container.appendChild(div);
  });
}

// -------- STORIES PAGE --------
function renderStories() {
  const list = document.getElementById("story-list");
  if (!list) return;
  list.innerHTML = "";
  stories.slice().reverse().forEach(story => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${story.title}</h3>
      <div class="card-meta">
        <span>Shared by ${story.name}</span>
      </div>
      <p>${story.content}</p>
    `;
    list.appendChild(div);
  });
}

function initStories() {
  const form = document.getElementById("story-form");
  if (!form) return;
  renderStories();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("story-name").value.trim();
    const title = document.getElementById("story-title").value.trim();
    const content = document.getElementById("story-content").value.trim();
    if (!name || !title || !content) return;
    stories.push({ name, title, content });
    form.reset();
    renderStories();
    updateDashboardStats();
    alert("Thank you! Your Kudla story has been added (demo).");
  });
}

// -------- DASHBOARD PAGE --------
function renderUserTable() {
  const body = document.querySelector("#user-table tbody");
  if (!body) return;
  body.innerHTML = "";
  users.forEach((user, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${user.name}</td>
      <td>${user.role}</td>
    `;
    body.appendChild(tr);
  });
}

function renderRoleChart() {
  const roleChartEl = document.getElementById("role-chart");
  if (!roleChartEl) return;
  const counts = { Visitor: 0, Blogger: 0, Guide: 0 };
  users.forEach(u => {
    if (counts[u.role] !== undefined) counts[u.role]++;
  });
  roleChartEl.innerHTML = "";
  Object.entries(counts).forEach(([role, count]) => {
    const barWrapper = document.createElement("div");
    barWrapper.style.flex = "1";
    barWrapper.innerHTML = `
      <div class="bar">
        <div class="bar-inner" style="height:${count * 25 || 8}px"></div>
      </div>
      <div class="bar-label">${role} (${count})</div>
    `;
    roleChartEl.appendChild(barWrapper);
  });
}

function updateDashboardStats() {
  const statUsersEl = document.getElementById("stat-users");
  const statPostsEl = document.getElementById("stat-posts");
  const statDestinationsEl = document.getElementById("stat-destinations");
  const statCommentsEl = document.getElementById("stat-comments");

  if (!statUsersEl) return; // not on dashboard page

  statUsersEl.textContent = users.length;
  statPostsEl.textContent = posts.length + stories.length;
  statDestinationsEl.textContent = destinations.length;

  let totalComments = 0;
  Object.values(comments).forEach(arr => totalComments += arr.length);
  statCommentsEl.textContent = totalComments;

  renderUserTable();
  renderRoleChart();
}

function initDashboard() {
  updateDashboardStats();
  const userForm = document.getElementById("user-form");
  if (userForm) {
    userForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("user-name").value.trim();
      const role = document.getElementById("user-role").value;
      if (!name) return;
      users.push({ name, role });
      userForm.reset();
      updateDashboardStats();
    });
  }
}

// -------- CONTACT PAGE --------
function initContact() {
  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We'll get back to you via email (demo).");
    contactForm.reset();
  });
}

// -------- INIT BY PAGE --------
document.addEventListener("DOMContentLoaded", () => {
  setYear();
  const page = document.body.dataset.page;

  if (page === "home")      initHome();
  if (page === "blog")      initBlog();
  if (page === "destinations") initDestinations();
  if (page === "guides")    initGuides();
  if (page === "stories")   initStories();
  if (page === "dashboard") initDashboard();
  if (page === "contact")   initContact();
});
