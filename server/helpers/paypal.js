const paypal = require("paypal-rest-sdk");




paypal.configure({
  mode: "sandbox",
  client_id:  "AQUoscZobhdj9d6Y183-inySPnyg2LoXE81u50vTdpD2doWJYCqBjG8icxpSIUWObTDz3e3ELmJ3DYWa", //process.env.PAYPAL_CLIENT_ID,
  client_secret: "EPaMuA4iDBZ42DBasayVG0VpH2AazFUdghuy9BIb5Rtb77FWZ4PGVdJGO1Vd8tHI0Kp6zWlMZwAngv4e", //process.env.PAYPAL_CLIENT_SECRET,
});

//console.log(`PayPal Client ID: ${client_secret}`);
//console.log(`PayPal Cl ient Secret: ${client_id}`);


module.exports = paypal;
