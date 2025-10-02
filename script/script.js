document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    let megaMenu = this.nextElementSibling;
    if (megaMenu && megaMenu.classList.contains("mega-menu")) {
      e.preventDefault();
      megaMenu.style.display = megaMenu.style.display === "block" ? "none" : "block";
    }
  });
});


//
const value = document.getElementById("value");
    const increment = document.getElementById("increment");
    const decrement = document.getElementById("decrement");

    let count = 1;

    function updateButtons() {
      decrement.disabled = (count === 1);
      increment.disabled = (count === 4);
    }

    increment.addEventListener("click", () => {
      if (count < 4) {
        count++;
        value.textContent = count;
        updateButtons();
      }
    });

    decrement.addEventListener("click", () => {
      if (count > 1) {
        count--;
        value.textContent = count;
        updateButtons();
      }
    });

    // Initialize
    updateButtons();


    //
    document.addEventListener('DOMContentLoaded', ()=> {
       const cartIcon = document.querySelector('.cart-icon span');
       const sidebar = document.getElementById('sidebar');

       cartIcon.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });
  
      const closeButton = document.querySelector('.sidebar-close');
      closeButton.addEventListener('click', () => {
        sidebar.classList.remove('open');
      });


    });



    // Default values
    const defaults = {
      fname: "John",
      lname: "Doe",
      phone: "9876543210",
      email: "john.doe@example.com",
      address: "123 Main Street, New York, USA"
    };

    // Attach onclick event to each input
    for (let id in defaults) {
      document.getElementById(id).addEventListener("click", function() {
        if (this.value === "") {  // fill only if empty
          this.value = defaults[id];
        }
      });
    }