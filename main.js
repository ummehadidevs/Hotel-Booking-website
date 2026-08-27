```javascript
const hotels = [

    {
        name: "The Grand Palace",
        location: "Dhaka, Bangladesh",
        price: 120,
        rating: 4.9,
        type: "luxury",
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "Sea View Resort",
        location: "Cox's Bazar, Bangladesh",
        price: 95,
        rating: 4.8,
        type: "resort",
        badge: "BEST SELLER",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "Royal Paradise",
        location: "Sylhet, Bangladesh",
        price: 85,
        rating: 4.7,
        type: "budget",
        badge: "GREAT VALUE",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "Luxury Crown Hotel",
        location: "Chittagong, Bangladesh",
        price: 110,
        rating: 4.8,
        type: "luxury",
        badge: "LUXURY",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "Green Valley Resort",
        location: "Sreemangal, Bangladesh",
        price: 75,
        rating: 4.6,
        type: "resort",
        badge: "NATURE",
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "Ocean Pearl",
        location: "Cox's Bazar, Bangladesh",
        price: 130,
        rating: 4.9,
        type: "luxury",
        badge: "TOP RATED",
        image: "https://images.unsplash.com/photo-1519821172141-b5d8a1a1c5b7?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "City Star Hotel",
        location: "Dhaka, Bangladesh",
        price: 60,
        rating: 4.5,
        type: "budget",
        badge: "VALUE",
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "Mountain View",
        location: "Bandarban, Bangladesh",
        price: 90,
        rating: 4.7,
        type: "resort",
        badge: "NATURE",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"
    },


    {
        name: "Royal Blue Hotel",
        location: "Rajshahi, Bangladesh",
        price: 55,
        rating: 4.4,
        type: "budget",
        badge: "LOW PRICE",
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80"
    }

];



// 

function showHotels(hotelList) {


    const container =
        document.getElementById("hotelContainer");


//   

    container.innerHTML = "";


//    

    if (hotelList.length === 0) {

        container.innerHTML = `

            <div style="
                grid-column: 1 / -1;
                text-align: center;
                padding: 50px;
            ">

                <h2>
                    😔 No Hotel Found
                </h2>

                <p>
                    Try another location.
                </p>

            </div>

        `;

        return;
    }



    // 

    hotelList.forEach(function(hotel) {


        const card =
            document.createElement("div");


        card.className =
            "hotel-card";


        card.innerHTML = `

            <span class="badge">
                ${hotel.badge}
            </span>


            <button
                class="favorite"
                onclick="favoriteHotel(this)">

                ♡

            </button>


            <img
                class="hotel-image"
                src="${hotel.image}"
                alt="${hotel.name}"
            >


            <div class="hotel-info">


                <h3>
                    ${hotel.name}
                </h3>


                <p class="hotel-location">
                    📍 ${hotel.location}
                </p>


                <div class="stars">

                    ★★★★★

                    <span style="
                        color:#777;
                        font-size:13px;
                    ">

                        ${hotel.rating}

                    </span>

                </div>


                <div class="hotel-bottom">


                    <div class="hotel-price">

                        <strong>
                            $${hotel.price}
                        </strong>

                        <small>
                            / night
                        </small>

                    </div>


                    <button
                        class="book-btn"
                        onclick="openBooking('${hotel.name}')">

                        Book Now

                    </button>


                </div>

            </div>

        `;


        container.appendChild(card);

    });

}



{/*  SEARCH */}

function searchHotels() {


//  

    const location =
        document
        .getElementById("location")
        .value
        .toLowerCase()
        .trim();



    const checkin =
        document.getElementById("checkin").value;



    const checkout =
        document.getElementById("checkout").value;



//   

    if (location === "") {

        alert(
            "Please enter a location."
        );

        return;
    }



//    

    if (
        checkin !== "" &&
        checkout !== ""
    ) {

        if (checkout <= checkin) {

            alert(
                "Check-out date must be after Check-in date."
            );

            return;
        }

    }



//   

    const result =
        hotels.filter(function(hotel) {

            return hotel.location
                .toLowerCase()
                .includes(location);

        });



//    

    showHotels(result);



//    

    document
        .getElementById("hotels")
        .scrollIntoView({
            behavior: "smooth"
        });

}



{/*  HOTEL FILTER */}

function filterHotels(type) {


    /*
        যদি all হয়,
        সব hotel দেখাবে।
    */

    if (type === "all") {

        showHotels(hotels);

        return;
    }



// 

    const result =
        hotels.filter(function(hotel) {

            return hotel.type === type;

        });


    showHotels(result);

}



{/*  FAVORITE */}

function favoriteHotel(button) {


//    

    if (button.innerText === "♡") {

        button.innerText = "♥";

        button.style.color = "#d4a84f";

    }

    else {

        button.innerText = "♡";

        button.style.color = "#172033";

    }

}



{/*  BOOKING MODAL */}

function openBooking(hotelName) {


    /*
        Selected hotel-এর নাম দেখাচ্ছে।
    */

    document
        .getElementById("selectedHotel")
        .innerText = hotelName;



    /*
        Modal open।
    */

    document
        .getElementById("bookingModal")
        .style.display = "flex";

}



{/* CLOSE BOOKING */}

function closeBooking() {

    document
        .getElementById("bookingModal")
        .style.display = "none";

}



{/*  CONFIRM BOOKING */}

function confirmBooking() {


    const name =
        document
        .getElementById("name")
        .value
        .trim();


    const email =
        document
        .getElementById("bookingEmail")
        .value
        .trim();


    const phone =
        document
        .getElementById("phone")
        .value
        .trim();



//   

    if (
        name === "" ||
        email === "" ||
        phone === ""
    ) {

        alert(
            "Please fill all information."
        );

        return;
    }



    /*
        Booking successful message।
    */

    alert(

        "🎉 Booking Successful!\n\n" +

        "Thank you " +
        name +

        "!\n\n" +

        "Hotel: " +

        document
        .getElementById("selectedHotel")
        .innerText +

        "\n\nWe will contact you soon."

    );



    /*
        Modal close।
    */

    closeBooking();



    /*
        Input clear।
    */

    document
        .getElementById("name")
        .value = "";


    document
        .getElementById("bookingEmail")
        .value = "";


    document
        .getElementById("phone")
        .value = "";

}



/* =====================================================
                    LOGIN
===================================================== */

function loginUser() {

    alert(
        "Login system will be connected with backend."
    );

}



/* =====================================================
                    EXPLORE HOTELS
===================================================== */

function goToHotels() {

    document
        .getElementById("hotels")
        .scrollIntoView({
            behavior: "smooth"
        });

}



/* =====================================================
                    VIDEO
===================================================== */

function showVideo() {

    alert(
        "Hotel introduction video will play here."
    );

}



/* =====================================================
                    ABOUT
===================================================== */

function showAbout() {

    alert(
        "StayLux helps you find beautiful hotels at great prices."
    );

}



/* =====================================================
                    NEWSLETTER
===================================================== */

function subscribe() {


    const email =
        document
        .getElementById("email")
        .value
        .trim();



    if (email === "") {

        alert(
            "Please enter your email."
        );

        return;
    }



    alert(
        "🎉 Thank you for subscribing!"
    );



    document
        .getElementById("email")
        .value = "";

}



/* =====================================================
                    WEBSITE START
===================================================== */

/*
    Website load হওয়ার সময়
    সব hotel দেখাবে।
*/

showHotels(hotels);
```
