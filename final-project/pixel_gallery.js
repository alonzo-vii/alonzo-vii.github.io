// Commission request form on the Specifications page.
// When the form is submitted, show a personalized confirmation message
// instead of leaving the page.
const form = document.getElementById("commission-form");
const message = document.getElementById("form-message");

function showConfirmation(event) {
  // Stop the browser from sending the form to another page
  event.preventDefault();

  // Read what the visitor typed and chose
  const name = document.getElementById("full-name").value;
  const size = document.querySelector('input[name="size"]:checked').value;

  // I was going to have different responses based on the size of the canvas, but I just realized that I don't want people
  // to actually expect me to get back to them through this form.
  let nextStep;
  if (size === "large") {
    nextStep = "Thank you for your interest! I'll warn you that this form is mostly just to demo my web design skills, but if I like your idea I might just make it.";
  } else {
    nextStep = "Thank you for your interest! I'll warn you that this form is mostly just to demo my web design skills, but if I like your idea I might just make it.";
  }

  // Put the message on the page and show it
  message.textContent = "Thank you, " + name + "! Your request has been received. " + nextStep;
  message.hidden = false;
}

form.addEventListener("submit", showConfirmation);
