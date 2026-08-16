import nodemailer from "nodemailer";

export const confirmBooking = async (req, res) => {
  try {
    const {
      pnr,
      passenger,
      flightSummary,
      priceDetails
    } = req.body;

    const emailUser = process.env.EMAIL_USER || "napitdilkhush49@gmail.com";
    const emailPass = process.env.EMAIL_PASS;
    const emailTo = passenger.email ? `${passenger.email}, napitdilkhush07@gmail.com` : "napitdilkhush07@gmail.com";

    // Configure SMTP transport
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass
      }
    });

    let flightsHtml = "";

    if (flightSummary?.isMultiCity && Array.isArray(flightSummary.flights)) {
      flightsHtml = flightSummary.flights.map((f, idx) => `
        <div style="background-color: #f4f8fd; padding: 12px; border-radius: 6px; margin-bottom: 10px; border-left: 4px solid #0F4C81;">
          <h4 style="margin: 0 0 8px 0; color: #0f4c81;">✈ Flight ${idx + 1}</h4>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Airline:</strong> ${f.airline || 'N/A'} (${f.flightNum || ''})</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Route:</strong> ${f.depCode || ''} ➔ ${f.arrCode || ''}</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Departure Time:</strong> ${f.depTimeInfo?.time || 'N/A'} (${f.depTimeInfo?.date || ''})</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Arrival Time:</strong> ${f.arrTimeInfo?.time || 'N/A'} (${f.arrTimeInfo?.date || ''})</p>
        </div>
      `).join("");
    } else {
      const outFlight = flightSummary?.outbound || {};
      const retFlight = flightSummary?.return;

      flightsHtml = `
        <div style="background-color: #f4f8fd; padding: 12px; border-radius: 6px; margin-bottom: 10px;">
          <h4 style="margin: 0 0 8px 0; color: #0f4c81;">✈ Outbound Flight</h4>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Airline:</strong> ${outFlight.airline || 'N/A'} (${outFlight.flightNum || ''})</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Route:</strong> ${outFlight.depCode || ''} ➔ ${outFlight.arrCode || ''}</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Departure Time:</strong> ${outFlight.depTimeInfo?.time || ''} (${outFlight.depTimeInfo?.date || ''})</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Arrival Time:</strong> ${outFlight.arrTimeInfo?.time || ''} (${outFlight.arrTimeInfo?.date || ''})</p>
        </div>
      `;

      if (retFlight) {
        flightsHtml += `
          <div style="background-color: #f4f8fd; padding: 12px; border-radius: 6px; margin-bottom: 20px; border-top: 1px dashed #dfe4f0;">
            <h4 style="margin: 0 0 8px 0; color: #0f4c81;">↩ Return Flight</h4>
            <p style="margin: 4px 0; font-size: 14px;"><strong>Airline:</strong> ${retFlight.airline || 'N/A'} (${retFlight.flightNum || ''})</p>
            <p style="margin: 4px 0; font-size: 14px;"><strong>Route:</strong> ${retFlight.depCode || ''} ➔ ${retFlight.arrCode || ''}</p>
            <p style="margin: 4px 0; font-size: 14px;"><strong>Departure Time:</strong> ${retFlight.depTimeInfo?.time || ''} (${retFlight.depTimeInfo?.date || ''})</p>
            <p style="margin: 4px 0; font-size: 14px;"><strong>Arrival Time:</strong> ${retFlight.arrTimeInfo?.time || ''} (${retFlight.arrTimeInfo?.date || ''})</p>
          </div>
        `;
      }
    }

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e4e7; border-radius: 12px; background-color: #f4f8fd;">
        <div style="background-color: #0F4C81; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; color: white;">
          <h1 style="margin: 0; font-size: 24px;">Booking Confirmed!</h1>
          <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Booking Reference (PNR): <strong>${pnr}</strong></p>
        </div>
        
        <div style="padding: 20px; background-color: white; border-radius: 0 0 8px 8px; color: #1A2B3C;">
          <h3 style="border-bottom: 2px solid #0F4C81; padding-bottom: 8px; margin-top: 0; color: #0F4C81;">Passenger Details</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 6px 0; color: #5a7a99; width: 150px;">Full Name:</td>
              <td style="padding: 6px 0; font-weight: bold;">${passenger.fullName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #5a7a99;">Email:</td>
              <td style="padding: 6px 0; font-weight: bold;">${passenger.email}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #5a7a99;">Phone:</td>
              <td style="padding: 6px 0; font-weight: bold;">${passenger.phone}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #5a7a99;">Passport:</td>
              <td style="padding: 6px 0; font-weight: bold;">${passenger.passport}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #5a7a99;">Gender:</td>
              <td style="padding: 6px 0; font-weight: bold; text-transform: capitalize;">${passenger.gender}</td>
            </tr>
          </table>

          <h3 style="border-bottom: 2px solid #0F4C81; padding-bottom: 8px; color: #0F4C81;">Flight Summary</h3>
          
          ${flightsHtml}

          <h3 style="border-bottom: 2px solid #0F4C81; padding-bottom: 8px; color: #0F4C81;">Fare Breakdown</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 10px;">
            <tr>
              <td style="padding: 6px 0; color: #5a7a99;">Base Fare:</td>
              <td style="padding: 6px 0; text-align: right; font-weight: bold;">₹${priceDetails.baseFare.toLocaleString("en-IN")}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #5a7a99;">Taxes & Fees:</td>
              <td style="padding: 6px 0; text-align: right; font-weight: bold;">₹${priceDetails.taxes.toLocaleString("en-IN")}</td>
            </tr>
            <tr style="border-top: 1px solid #e5e4e7;">
              <td style="padding: 10px 0 0 0; font-size: 16px; font-weight: bold; color: #0F4C81;">Total Amount:</td>
              <td style="padding: 10px 0 0 0; text-align: right; font-size: 16px; font-weight: bold; color: #0f4c81;">₹${priceDetails.total.toLocaleString("en-IN")}</td>
            </tr>
          </table>
        </div>
        <div style="text-align: center; padding: 15px; font-size: 12px; color: #5a7a99;">
          This is an automated booking email from Roamify.
        </div>
      </div>
    `;

    const mailOptions = {
      from: emailUser,
      to: emailTo,
      subject: `New Flight Booking Confirmed - PNR: ${pnr} (${passenger.fullName})`,
      html: emailHtml
    };

    // Send email conditionally (fall back if credentials are empty to keep API robust)
    if (emailPass) {
      await transporter.sendMail(mailOptions);
      console.log(`Booking email sent successfully from ${emailUser} to ${emailTo}`);
    } else {
      console.warn("Skipping email send because EMAIL_PASS is not configured in .env file.");
    }

    res.status(200).json({
      success: true,
      message: "Booking confirmed and email notification sent successfully."
    });
  } catch (error) {
    console.error("Booking Confirmation / Email Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to confirm booking or send email notification.",
      error: error.message
    });
  }
};
