
function orderFood(food) {

    const phoneNumber = "254793009575";

    const message = "Hello Delicious Bites! I want to order: " + food;

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}
