// EMAIL COPY FUNCTIONALITEIT
document.querySelectorAll('.contact').forEach(mail => {
  mail.addEventListener('click', () => {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(mail);
    selection.removeAllRanges();
    selection.addRange(range);

    try {
      document.execCommand('copy');
      selection.removeAllRanges();

      const mailText = mail.querySelector('.mail');
      if (mailText) {
        mailText.dataset.status = 'Copied!';
        mail.classList.add('success');

        setTimeout(() => {
          mail.classList.remove('success');
          mailText.dataset.status = 'Click to Copy';
        }, 1200);
      }
    } catch (e) {}
  });
});

// EMAIL COPY KNOPPEN
function initCopyEmailButton(id, email) {
  const btn = document.getElementById(id);
  if (!btn) return;

  const copyText = btn.querySelector(".copy-text");
  const copiedText = btn.querySelector(".copied-text");

  btn.addEventListener("click", () => {
    navigator.clipboard.writeText(email).then(() => {
      copyText.style.opacity = '0';
      copyText.style.transform = 'translateY(-100%)';
      copiedText.style.opacity = '1';
      copiedText.style.transform = 'translateY(0)';

      setTimeout(() => {
        copyText.style.opacity = '1';
        copyText.style.transform = 'translateY(0)';
        copiedText.style.opacity = '0';
        copiedText.style.transform = 'translateY(100%)';
      }, 2000);
    });
  });
}

initCopyEmailButton("copyEmail", "contact@lyom.studio");
initCopyEmailButton("copyEmailFooter", "contact@lyom.studio");

// FORM INVULLEN EN FEEDBACK
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact-form");
  const submitBtn = form.querySelector(".submit-btn");
  const btnText = submitBtn.querySelector(".btn-text");
  const loader = submitBtn.querySelector(".loader");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const subjectField = form.querySelector('input[name="_subject"]');
const now = new Date();
const formattedDate = now.toLocaleDateString("nl-NL");
const formattedTime = now.toLocaleTimeString("nl-NL");
subjectField.value = `New submission! LYOM.STUDIO (${formattedDate} ${formattedTime})`;

    const rawFormData = new FormData(form);

    submitBtn.disabled = true;
    submitBtn.classList.remove("success", "error");
    btnText.textContent = "Sending";
    loader.style.display = "inline-block";

    $.ajax({
      method: "POST",
      url: "https://formsubmit.co/ajax/3eb3a1dbcd23e031f726c9d5b5887551", // jouw e-mailadres of token
      data: rawFormData,
      processData: false,
      contentType: false,
      dataType: "json",
      accepts: "application/json",
      success: (data) => {
        loader.style.display = "none";
        btnText.textContent = "Thank you for your message!";
        submitBtn.classList.add("success");
        form.reset();
        submitBtn.disabled = false;
      },
      error: (err) => {
        loader.style.display = "none";
        btnText.textContent = "Something went wrong. Try again.";
        submitBtn.classList.add("error");
        submitBtn.disabled = false;
      }
    });
  });
});

/* ————— TIMELINE FADE ANIMATION (PRECISE SYNC) ————— */
document.addEventListener("DOMContentLoaded", function() {
    
    const container = document.getElementById('timelineContainer');
    const progressLine = document.getElementById('timelineProgress');
    const steps = document.querySelectorAll('.timeline-step');

    if (container && progressLine && steps.length > 0) {
        
        window.addEventListener('scroll', () => {
            const viewportHeight = window.innerHeight;
            const containerRect = container.getBoundingClientRect();
            
            // 1. Line Progress Calculation
            // We want the line to start filling when the TOP of the container hits the CENTER of the screen
            // We want it full when the BOTTOM of the container hits the CENTER of the screen
            const distFromTop = (viewportHeight / 2) - containerRect.top;
            const totalHeight = containerRect.height;
            
            let percentage = (distFromTop / totalHeight) * 100;
            
            // Clamp between 0 and 100
            percentage = Math.min(Math.max(percentage, 0), 100);
            
            progressLine.style.height = `${percentage}%`;

            // 2. Active Zone Fade (Step Highlight)
            steps.forEach(step => {
                const stepRect = step.getBoundingClientRect();
                const stepCenter = stepRect.top + (stepRect.height / 2);
                
                // Active Zone: Middle 30% of screen
                const zoneTop = viewportHeight * 0.35;
                const zoneBottom = viewportHeight * 0.65;

                if (stepCenter > zoneTop && stepCenter < zoneBottom) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
        });
    }
});

/* ————— PROJECT PROCESS INTERACTIVITY ————— */
document.addEventListener("DOMContentLoaded", function() {
    const processSection = document.getElementById('processSection');
    
    if (processSection) {
        const stepperItems = processSection.querySelectorAll('.stepper-item');
        const contentBlocks = processSection.querySelectorAll('.step-content');
        const descriptions = processSection.querySelectorAll('.stepper-description');

        function updateProcessStep(stepNumber) {
            stepperItems.forEach(item => {
                const isActive = item.getAttribute('data-step') === stepNumber;
                item.classList.toggle('active', isActive);
            });

            contentBlocks.forEach(block => {
                const isActive = block.getAttribute('data-step') === stepNumber;
                block.classList.toggle('active', isActive);
            });
            
            descriptions.forEach(desc => {
                const isActive = desc.getAttribute('data-step') === stepNumber;
                desc.classList.toggle('active', isActive);
            });
        }

        stepperItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const step = item.getAttribute('data-step');
                updateProcessStep(step);
            });
        });
        
        // Initialize the first step
        updateProcessStep('1');
    }
});

