const chatbotResponses = {

    "hello": [
        "Hi there! Welcome to Solutya Pvt. Ltd. 😊 How can I help you today?",
        "Hey! Great to see you here. What can I help you with?",
        "Hi! 👋 Ask me anything about our services, pricing, or team."
    ],

    "hi": [
        "Hello! 👋 How can I help you today?",
        "Hey there! What brings you to Solutya today?",
        "Hi! Happy to help — what are you looking for?"
    ],

    "service": [
        "We offer Web Development, App Development, Cloud Solutions, E-Commerce, SEO, and Digital Marketing. Which one are you interested in?",
        "Our core services cover websites, mobile apps, cloud infrastructure, online stores, SEO, and digital marketing. Want details on any of these?",
        "From building your website to marketing it online — we cover the full journey. Which service caught your eye?"
    ],

    "web": [
        "Our web development team builds fast, responsive, SEO-friendly websites using modern technologies. Want a quote for your project?",
        "We design and build custom websites tailored to your business — from simple landing pages to full platforms."
    ],

    "app": [
        "We build native and cross-platform apps for both Android and iOS. Do you have an app idea in mind?",
        "Our app developers can turn your idea into a smooth, native-feeling Android or iOS app."
    ],

    "cloud": [
        "We provide secure cloud hosting and enterprise infrastructure so your systems scale reliably.",
        "Need cloud migration or hosting? Our team sets up secure, scalable infrastructure for your business."
    ],

    "ecommerce": [
        "We build modern online stores with secure payment integration, ready to sell from day one.",
        "Looking to sell online? We design e-commerce stores with smooth checkout and payment integration."
    ],

    "seo": [
        "Our SEO team helps improve your Google rankings and drive more organic traffic to your site.",
        "We optimize your site's structure and content so it ranks higher and reaches more customers."
    ],

    "marketing": [
        "We run strategic digital marketing campaigns to help your business grow online.",
        "Our digital marketing services cover everything from social media to paid ads and content strategy."
    ],

    "price": [
        "Pricing depends on your project scope. Please share a few details in the Contact section and our team will send you a custom quote!",
        "Every project's a bit different, so pricing varies — tell us more in the Contact form and we'll get you an accurate quote.",
        "Great question! Costs depend on features and scale. Fill out the Contact form and we'll follow up with pricing."
    ],

    "cost": [
        "Pricing depends on your project scope. Please share a few details in the Contact section and our team will send you a custom quote!",
        "Costs vary by project size — reach out through our Contact form and we'll put together a quote for you."
    ],

    "contact": [
        "You can reach us through the Contact section, or email us directly. Would you like me to point you there?",
        "Head to the Contact section below to send us a message — our team replies quickly!",
        "The Contact form is the fastest way to reach our team directly."
    ],

    "team": [
        "Meet our expert team in the Team section above — we have software engineers, designers, and full stack developers!",
        "Our team is made up of experienced developers and designers passionate about building great products.",
        "Check out the Team section to see the people behind Solutya's projects!"
    ],

    "portfolio": [
        "Check out our Latest Projects in the Portfolio section above for examples of our work!",
        "We've got a range of projects showcased in the Portfolio section — take a look!"
    ],

    "hours": [
        "We're available 24/7 to support you!",
        "Our support team is on standby around the clock — reach out anytime."
    ],

    "location": [
        "We're a software company based in Bangladesh, working with clients worldwide.",
        "Solutya is headquartered in Bangladesh, but we work with businesses globally."
    ],

    "experience": [
        "We've completed 150+ projects for 120+ happy clients over 10+ years!",
        "With over a decade of experience and a team of 20+ developers, we know how to deliver."
    ],

    "who": [
        "I'm the Solutya Assistant — here to answer quick questions about our services, pricing, and team!",
        "I'm a virtual assistant for Solutya Pvt. Ltd., happy to help point you in the right direction."
    ],

    "how are you": [
        "I'm doing great, thanks for asking! How can I help you today?",
        "Running smoothly! 😊 What can I do for you?"
    ],

    "help": [
        "Sure! I can tell you about our Services, Pricing, Team, or how to Contact us — what would you like to know?",
        "Happy to help — ask me about our services, our team, or how to get a quote."
    ],

    "human": [
        "Of course! Please use the Contact form below and a real team member will get back to you shortly.",
        "I'll get a real person involved — just send a message through the Contact section and our team will follow up."
    ],

    "thanks": [
        "You're welcome! Let me know if there's anything else I can help with. 😊",
        "Anytime! Happy to help further if you need anything else."
    ],

    "thank you": [
        "You're welcome! Let me know if there's anything else I can help with. 😊",
        "Glad I could help! Feel free to ask if anything else comes to mind."
    ],

    "bye": [
        "Thanks for stopping by! Have a great day. 👋",
        "See you soon! Reach out anytime you have questions. 👋"
    ],

    "default": [
        "Thanks for your message! Our team will get back to you shortly. In the meantime, feel free to ask me about our Services, Pricing, or how to Contact us.",
        "I might not have a specific answer for that, but you can ask me about our Services, Team, Portfolio, or Pricing!",
        "Good question — for anything specific, our team can help directly through the Contact form. Meanwhile, want to know about our Services or Pricing?"
    ]
};



function getBotResponse(userText) {
    const text = userText.toLowerCase();

    for (const keyword in chatbotResponses) {
        if (keyword !== "default" && text.includes(keyword)) {
            return pickRandom(chatbotResponses[keyword]);
        }
    }

    return pickRandom(chatbotResponses["default"]);


}

// Picks a random item from a list of possible replies
function pickRandom(replies) {
    return replies[Math.floor(Math.random() * replies.length)];
}



document.addEventListener("DOMContentLoaded", () => {

    const toggleBtn = document.getElementById("chatbotToggle");
    const closeBtn = document.getElementById("chatbotClose");
    const box = document.getElementById("chatbotBox");
    const messages = document.getElementById("chatbotMessages");
    const input = document.getElementById("chatbotInput");
    const sendBtn = document.getElementById("chatbotSend");

    if (!toggleBtn || !box) return; // widget not on this page, skip safely

    // Open / close the chat window
    toggleBtn.addEventListener("click", () => {
        box.classList.toggle("active");
        if (box.classList.contains("active")) {
            input.focus();
        }
    });

    closeBtn.addEventListener("click", () => {
        box.classList.remove("active");
    });

    // Adds a message bubble to the chat window
    function addMessage(text, sender) {
        const msg = document.createElement("div");
        msg.classList.add("chatbot-msg", sender === "user" ? "user-msg" : "bot-msg");
        msg.textContent = text;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    }

    // Handles sending a message
    function sendMessage() {
        const text = input.value.trim();
        if (text === "") return;

        addMessage(text, "user");
        input.value = "";

        // Small delay so the bot reply feels natural
        setTimeout(() => {
            const reply = getBotResponse(text);
            addMessage(reply, "bot");
        }, 500);
    }

    sendBtn.addEventListener("click", sendMessage);

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    });

});