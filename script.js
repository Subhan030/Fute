function addAmenity(){
    let input = document.getElementById("amenityInput");
    let text = input.value.trim();

    if(text == ""){
        alert("Please enter an amenity name.")
        return
    }
    let li = document.createElement("li")
    li.textContent = text
    document.getElementById("amenityList").appendChild(li)
    input.value = "";
}

function showPrice(){
    let unit = document.getElementById("unit").value
    let priceInfo = document.getElementById("priceInfo")

    if(unit == "2BHK"){
        priceInfo.textContent = "Price"
    }
}
function submitForm(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let unit = document.getElementById("unit").value;
  let msg = document.getElementById("formMsg");

  if (name === "") {
    msg.style.color = "red";
    msg.textContent = "Please enter your name.";
    return;
  }
  if (email === "") {
    msg.style.color = "red"; 
    msg.textContent = "Please enter your email.";
    return;
  }
  if (phone === "") {
    msg.style.color = "red";
    msg.textContent = "Please enter your phone number.";
    return;
  }
  if (unit === "") {
    msg.style.color = "red";
    msg.textContent = "Please select interested unit type.";
    return;
  }

  msg.style.color = "green";
  msg.textContent = "Thank you! Our sales team will contact you soon.";
  document.getElementById("enquiryForm").reset();
  document.getElementById("priceInfo").textContent = "";
}
function showPrice() {
  let unit = document.getElementById("unit").value;
  let priceInfo = document.getElementById("priceInfo");

  if (unit === "2BHK") {
    priceInfo.textContent = "Price: Rs. 75 Lakhs";
  } else if (unit === "3BHK") {
    priceInfo.textContent = "Price: Rs. 95 Lakhs";
  } else {
    priceInfo.textContent = "";
  }
}