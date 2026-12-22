const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const techTicker = document.querySelector(".tech-ticker");
const techTickerToggle = document.querySelector(".tech-ticker-toggle");

if (techTicker && techTickerToggle) {
  techTickerToggle.addEventListener("click", () => {
    const isPaused = techTicker.classList.toggle("is-paused");
    techTickerToggle.setAttribute("aria-pressed", String(isPaused));
    techTickerToggle.setAttribute("aria-label", `${isPaused ? "Play" : "Pause"} technology ticker`);
    techTickerToggle.textContent = isPaused ? "Play" : "Pause";
  });
}

const profileChatLauncher = document.querySelector(".profile-chat-launcher");
const profileChatPanel = document.querySelector("#profile-chat-panel");
const profileChatClose = document.querySelector(".profile-chat-close");
const profileChatForm = document.querySelector("#profile-chat-form");
const profileChatInput = document.querySelector("#profile-chat-input");
const profileChatMessages = document.querySelector("#profile-chat-messages");

if (profileChatLauncher && profileChatPanel && profileChatClose && profileChatForm && profileChatInput && profileChatMessages) {
  const setChatOpen = (isOpen) => {
    profileChatPanel.hidden = !isOpen;
    profileChatLauncher.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) profileChatInput.focus();
    else profileChatLauncher.focus();
  };

  const answerQuestion = (question) => {
    const text = question.toLowerCase();

    if (/\b(leetcode|problems?|coding questions?)\b/.test(text)) {
      return "Tarun has solved 741 problems on LeetCode. His profile is leetcode.com/u/tk4977163.";
    }
    if (/\b(bookings?|supplier|revenue|nps|reviews?|failures?)\b/.test(text)) {
      return "At JPMorgan Chase, Tarun delivered a high-revenue-impact Chase Travel project that improved customer NPS and helped unlock 500+ incremental bookings. He also implemented runtime supplier failover, reducing booking failures by 10% and improving customer review metrics by 6%.";
    }
    if (/\b(automation|validation|ui testing|testing time)\b/.test(text)) {
      return "Tarun created feature-specific UI validation skills and automation tools that reduced validation time from 3 days to 1 day.";
    }
    if (/\b(skill|skills|technology|technologies|tech stack|tools|programming|good at)\b/.test(text)) {
      return "His skills include .NET Framework, ASP.NET Web API, microservices, distributed systems, RabbitMQ, AWS, Angular, React, Node.js, SQL, MongoDB, JavaScript, C++, and Python.";
    }
    if (/\b(education|degree|college|university|study)\b/.test(text)) {
      return "Tarun earned a B.Tech in Information Technology from Maharaja Surajmal Institute of Technology (MSIT), graduating in 2022 with a 9.3 CGPA.";
    }
    if (/\b(project|projects|portfolio work)\b/.test(text)) {
      return "Selected projects include a Shopping Cart REST API, Image Scrambling, a Task Management App, and Triponvo, a travel itinerary platform.";
    }
    if (/\b(award|awards|achievement|achievements|recognition|cert|certification|certifications)\b/.test(text)) {
      return "Tarun received JPMorgan Chase Employee Appreciation recognition in 2024 and the Core Value Recognition Award - Heart in 2026. He also has a 3-star CodeChef rating.";
    }
    if (/\b(contact|email|reach|connect|phone)\b/.test(text)) {
      return "You can contact Tarun at mr.tarun.dev@gmail.com or through LinkedIn at linkedin.com/in/tarun200999. His phone number is masked on this public portfolio.";
    }
    if (/\b(experience|career|role|job|work|jpmc|jpmorgan|who is|what does|tell me about|profile|background)\b/.test(text)) {
      return "Tarun is a Software Engineer II at JPMorgan Chase in Gurugram. He joined as a Software Trainee in July 2022, became a Software Engineer in January 2023, and moved into his current role in January 2025. He has 4+ years of backend-focused and full-stack experience.";
    }
    if (/\b(location|based|where)\b/.test(text)) {
      return "Tarun is based in Gurugram, Haryana, India.";
    }

    return "I don't have that detail in Tarun's portfolio. Try asking about his experience, skills, projects, education, achievements, LeetCode, or contact details.";
  };

  const addChatMessage = (message, sender) => {
    const item = document.createElement("div");
    item.className = `profile-chat-message ${sender === "user" ? "profile-chat-user" : "profile-chat-assistant"}`;
    item.textContent = message;
    profileChatMessages.append(item);
    profileChatMessages.scrollTop = profileChatMessages.scrollHeight;
  };

  const submitChatQuestion = (question) => {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;

    addChatMessage(cleanQuestion, "user");
    addChatMessage(answerQuestion(cleanQuestion), "assistant");
    profileChatInput.value = "";
    profileChatInput.focus();
  };

  profileChatLauncher.addEventListener("click", () => {
    setChatOpen(profileChatPanel.hidden);
  });
  profileChatClose.addEventListener("click", () => setChatOpen(false));
  profileChatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    submitChatQuestion(profileChatInput.value);
  });
  document.querySelectorAll("[data-chat-question]").forEach((prompt) => {
    prompt.addEventListener("click", () => submitChatQuestion(prompt.dataset.chatQuestion || ""));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !profileChatPanel.hidden) setChatOpen(false);
  });
}
