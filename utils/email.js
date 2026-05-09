const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendEmail = async (to, listing) => {
    const result = await resend.emails.send({
        from: "WanderLust <onboarding@resend.dev>",
        to,
        subject: `🎉 Booking Confirmed - ${listing.title}`,
        html: `
      <div style="font-family: Arial, sans-serif; background:#f7f7f7; padding:20px;">
        
        <!-- Container -->
        <div style="max-width:600px;margin:auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.1);">

          <!-- Header -->
          <div style="background:#ff385c;padding:20px;color:white;text-align:center;">
            <h1 style="margin:0;">WanderLust</h1>
            <p style="margin:5px 0 0;">Booking Confirmation</p>
          </div>

          <!-- Body -->
          <div style="padding:20px;">

            <h2 style="color:#333;">Hi 👋 Your booking is confirmed!</h2>

            <p style="color:#555;">
              Thank you for booking with WanderLust. Here are your reservation details:
            </p>

            <!-- Booking Card -->
            <div style="border:1px solid #eee;padding:15px;border-radius:10px;margin-top:15px;">

              <h3 style="margin:0 0 10px;">${listing.title}</h3>

              <p style="margin:5px 0;"><b>📍 Location:</b> ${listing.location}</p>
              <p style="margin:5px 0;"><b>🌍 Country:</b> ${listing.country}</p>
              <p style="margin:5px 0;"><b>💰 Price:</b> ₹${listing.price} / night</p>

            </div>

            <!-- CTA -->
            <div style="text-align:center;margin-top:25px;">
              <a href="http://localhost:8080/listings/${listing._id}"
                 style="background:#ff385c;color:white;padding:12px 20px;text-decoration:none;border-radius:8px;display:inline-block;">
                 View Your Booking
              </a>
            </div>

            <p style="margin-top:25px;color:#777;font-size:12px;">
              This is an automated confirmation email from WanderLust.
            </p>

          </div>
        </div>
      </div>
    `,
    });

    console.log("EMAIL RESULT:", result);
    return result;
};

module.exports = sendEmail;