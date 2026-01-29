// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Open envelope
envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  letter.style.display = "flex";

  setTimeout(() => {
    document.querySelector(".letter-window").classList.add("open");
  }, 50);
});

// Move NO button randomly
noBtn.addEventListener("mouseover", () => {
  const distance = 200;
  const angle = Math.random() * Math.PI * 2;

  const moveX = Math.cos(angle) * distance;
  const moveY = Math.sin(angle) * distance;

  noBtn.style.transition = "transform 0.3s ease";
  noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// YES button clicked
yesBtn.addEventListener("click", () => {
  title.textContent = "YEEYYYY!!! 💕";
  catImg.src = "assets/cat_dance.gif";

  document.querySelector(".letter-window").classList.add("final");
  buttons.style.display = "none";
  finalText.style.display = "block";

  sendEmailNotification();
});

// Email notification via Formspree
async function sendEmailNotification() {
  const formspreeUrl = "https://formspree.io/f/xnjvzqvo"; // YOUR Formspree ID

  const formData = new FormData();
  formData.append(
    "message",
    "BEBUUU said YES to your Valentine's Day proposal! 💌"
  );
  formData.append("timestamp", new Date().toLocaleString());
  formData.append("page", window.location.href);

  try {
    const response = await fetch(formspreeUrl, {
      method: "POST",
      body: formData,
      headers: {
        "Accept": "application/json"
      }
    });

    if (response.ok) {
      console.log("💌 Email notification sent successfully!");
    } else {
      console.error("❌ Failed to send email");
    }
  } catch (error) {
    console.error("⚠️ Error sending email:", error);
  }
}
