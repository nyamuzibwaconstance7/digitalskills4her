// Load workshops on page load
document.addEventListener('DOMContentLoaded', function() {
    loadWorkshops();
    populateWorkshopSelect();
    console.log("🌟 DigitalSkills4Her Platform Loaded!");
    console.log("💖 Empowering women through technology!");
    console.log("👩‍💻 Built with love by Constance N Nyamuzibwa");
});

// Global variable to track registrations
let workshopRegistrations = JSON.parse(JSON.stringify(workshops));

function loadWorkshops() {
    const workshopGrid = document.getElementById('workshopGrid');
    workshopGrid.innerHTML = ''; // Clear existing content
    
    workshopRegistrations.forEach(workshop => {
        const seatsLeft = workshop.seats - workshop.registered;
        const percentageFull = Math.round((workshop.registered / workshop.seats) * 100);
        
        const workshopCard = `
            <div class="workshop-card">
                <h3>${workshop.title}</h3>
                <p class="date">📅 ${workshop.date} | ⏰ ${workshop.time}</p>
                <span class="level">${workshop.level.toUpperCase()}</span>
                <p>${workshop.description}</p>
                <p><strong>👩‍🏫 Instructor:</strong> ${workshop.instructor}</p>
                <p><strong>📍 Location:</strong> ${workshop.location}</p>
                <p><strong>🎟️ Seats Available:</strong> ${seatsLeft} / ${workshop.seats}</p>
                <div style="background: #f0f0f0; border-radius: 10px; margin: 10px 0;">
                    <div style="background: ${percentageFull > 80 ? '#ff69b4' : '#9370db'}; width: ${percentageFull}%; height: 10px; border-radius: 10px; transition: width 0.5s;"></div>
                </div>
                <p style="color: var(--rose); font-weight: bold;">🌸 ${percentageFull}% full - Register now to secure your spot!</p>
            </div>
        `;
        workshopGrid.innerHTML += workshopCard;
    });
}

function populateWorkshopSelect() {
    const select = document.getElementById('workshopSelect');
    select.innerHTML = '<option value="">Select a workshop...</option>';
    
    workshopRegistrations.forEach(workshop => {
        const seatsLeft = workshop.seats - workshop.registered;
        if (seatsLeft > 0) {
            const option = document.createElement('option');
            option.value = workshop.id;
            option.textContent = `${workshop.title} - ${workshop.date} (${seatsLeft} seats left)`;
            select.appendChild(option);
        }
    });
}

function registerForWorkshop() {
    const workshopId = document.getElementById('workshopSelect').value;
    const name = document.getElementById('participantName').value;
    const email = document.getElementById('participantEmail').value;
    const phone = document.getElementById('participantPhone').value;
    const messageDiv = document.getElementById('registrationMessage');
    
    // Clear previous messages
    messageDiv.innerHTML = '';
    messageDiv.className = 'message';
    
    // Basic validation
    if (!workshopId || !name || !email || !phone) {
        messageDiv.textContent = "🌸 Please fill in all fields to join our sisterhood!";
        messageDiv.className = "message error";
        return;
    }
    
    if (!validateEmail(email)) {
        messageDiv.textContent = "💖 Please enter a valid email address!";
        messageDiv.className = "message error";
        return;
    }
    
    const workshop = workshopRegistrations.find(w => w.id == workshopId);
    
    if (!workshop) {
        messageDiv.textContent = "💖 Please select a valid workshop!";
        messageDiv.className = "message error";
        return;
    }
    
    const seatsLeft = workshop.seats - workshop.registered;
    
    if (seatsLeft <= 0) {
        messageDiv.textContent = "💖 Sorry sister, this workshop is fully booked! Join our waitlist or choose another workshop.";
        messageDiv.className = "message error";
        return;
    }
    
    // SUCCESSFUL REGISTRATION!
    workshop.registered += 1;
    
    messageDiv.innerHTML = `
        <div class="message success">
            🌸 <strong>Welcome to Our Sisterhood, ${name}!</strong><br><br>
            ✅ <strong>Successfully registered for:</strong> "${workshop.title}"<br>
            📅 <strong>Date:</strong> ${workshop.date}<br>
            ⏰ <strong>Time:</strong> ${workshop.time}<br>
            📍 <strong>Location:</strong> ${workshop.location}<br><br>
            📧 <strong>Confirmation sent to:</strong> ${email}<br>
            📱 <strong>We'll contact you at:</strong> ${phone}<br><br>
            <strong>🎉 You're taking an amazing step toward tech empowerment! 💪</strong><br>
            <em>We're excited to have you join our community of women in tech!</em>
        </div>
    `;
    
    // Show celebration effect
    showCelebration();
    
    // Clear form
    document.getElementById('participantName').value = '';
    document.getElementById('participantEmail').value = '';
    document.getElementById('participantPhone').value = '';
    
    // Update displays after a short delay
    setTimeout(() => {
        loadWorkshops();
        populateWorkshopSelect();
    }, 2000);
}

function validateEmail(email) {
    return email.includes('@') && email.includes('.');
}

function scrollToAffirmations() {
    document.getElementById('affirmations').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function showContactInfo(type) {
    const messages = {
        volunteer: "👩‍💻 Volunteer Opportunity!\n\nWe're looking passionate women to help us:\n• Teach workshops\n• Mentor participants\n• Organize events\n• Spread the word\n\nLet's discuss how you can contribute!",
        partner: "🏢 Partnership Opportunities!\n\nWe welcome organizations to:\n• Sponsor workshops\n• Provide venues\n• Donate equipment\n• Collaborate on projects\n\nLet's create impact together!",
        general: "💌 Get In Touch!\n\nWe'd love to hear from you about:\n• Workshop inquiries\n• Collaboration ideas\n• Questions about our programs\n• Suggestions and feedback\n\nReach out anytime!"
    };
    
    const contactInfo = `
💖 DigitalSkills4Her - Contact Constance 💖

${messages[type]}

📧 Email: constance@digitalskills4her.org
📱 Phone: +263 71 511 9590
💼 LinkedIn: linkedin.com/in/cnyamuzibwa
🌐 GitHub: github.com/constance-tech

Let's empower women together! 🌸✨
    `;
    
    alert(contactInfo);
}

function showCelebration() {
    // Create celebration elements
    const celebration = document.createElement('div');
    celebration.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 105, 180, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        z-index: 10000;
        color: white;
        font-size: 3rem;
        text-align: center;
    `;
    
    celebration.innerHTML = `
        <div style="font-size: 4rem;">🎉 🌸 💖</div>
        <h2>Welcome to the Sisterhood!</h2>
        <p style="font-size: 1.5rem;">You're officially registered! 🎊</p>
    `;
    
    document.body.appendChild(celebration);
    
    // Remove after 3 seconds
    setTimeout(() => {
        document.body.removeChild(celebration);
    }, 3000);
}

// Add email validation styling
document.getElementById('participantEmail').addEventListener('blur', function() {
    if (this.value && !validateEmail(this.value)) {
        this.style.borderColor = '#e53e3e';
        this.style.boxShadow = '0 0 10px rgba(229, 62, 62, 0.5)';
    } else {
        this.style.borderColor = '#ffb6c1';
        this.style.boxShadow = 'none';
    }
});

// Add some sparkle effects
function addSparkle() {
    const sparkles = ['✨', '🌟', '💫', '🌸', '💖', '👩‍💻'];
    const randomSparkle = sparkles[Math.floor(Math.random() * sparkles.length)];
    console.log(`${randomSparkle} You're amazing! ${randomSparkle}`);
}

// Call sparkle randomly
setInterval(addSparkle, 30000);