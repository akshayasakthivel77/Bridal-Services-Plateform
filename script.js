const translations = {

en: {
subtitle: "Your Dream Wedding Starts Here",
navHome: "Home",
navServices: "Services",
navArtists: "Artists",
navBooking: "Booking",
welcome: "Find Your Perfect Bridal Team",
description: "Makeup, Mehndi, Photography and Bridal Services.",
explore: "Explore Services",
serviceTitle: "Our Services",
makeup: "💄 Bridal Makeup",
mehndi: "🌿 Mehndi",
photo: "📸 Photography",
dress: "👗 Bridal Wear",
hair: "💇 Hair Styling",
skin: "✨ Skincare",
artistTitle: "Our Artists",
bookingTitle: "Book Your Appointment",
submit: "Submit Booking"
},

ta: {
subtitle: "உங்கள் கனவு திருமணம் இங்கே தொடங்குகிறது",
navHome: "முகப்பு",
navServices: "சேவைகள்",
navArtists: "கலைஞர்கள்",
navBooking: "முன்பதிவு",
welcome: "உங்கள் சிறந்த திருமணக் குழுவைக் கண்டறியுங்கள்",
description: "மேக்கப், மருதாணி, புகைப்படம் மற்றும் திருமண சேவைகள்.",
explore: "சேவைகளைப் பாருங்கள்",
serviceTitle: "எங்கள் சேவைகள்",
makeup: "💄 திருமண மேக்கப்",
mehndi: "🌿 மருதாணி",
photo: "📸 புகைப்படம்",
dress: "👗 திருமண ஆடை",
hair: "💇 முடி அலங்காரம்",
skin: "✨ சரும பராமரிப்பு",
artistTitle: "எங்கள் கலைஞர்கள்",
bookingTitle: "உங்கள் சந்திப்பை முன்பதிவு செய்யுங்கள்",
submit: "முன்பதிவு செய்"
},

hi: {
subtitle: "आपकी सपनों की शादी यहाँ शुरू होती है",
navHome: "होम",
navServices: "सेवाएँ",
navArtists: "कलाकार",
navBooking: "बुकिंग",
welcome: "अपनी पसंदीदा ब्राइडल टीम खोजें",
description: "मेकअप, मेहंदी, फ़ोटोग्राफ़ी और शादी सेवाएँ।",
explore: "सेवाएँ देखें",
serviceTitle: "हमारी सेवाएँ",
makeup: "💄 ब्राइडल मेकअप",
mehndi: "🌿 मेहंदी",
photo: "📸 फ़ोटोग्राफ़ी",
dress: "👗 शादी के कपड़े",
hair: "💇 हेयर स्टाइलिंग",
skin: "✨ त्वचा की देखभाल",
artistTitle: "हमारे कलाकार",
bookingTitle: "अपॉइंटमेंट बुक करें",
submit: "बुकिंग भेजें"
}

};

function changeLanguage() {

    let lang = document.getElementById("language").value;
    let words = translations[lang];

    for (let id in words) {
        let element = document.getElementById(id);

        if (element) {
            element.innerText = words[id];
        }
    }
}

function selectArtist(name) {
    document.getElementById("artist").value = name;

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let artist = document.getElementById("artist").value;

    document.getElementById("bookingStatus").innerText =
    "Thank you " + name +
    "! Your demo booking request for " +
    artist + " has been received.";

    this.reset();
});