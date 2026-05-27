const nodemailer = require("nodemailer");
const ejs = require('ejs');

let sendEmail = async ({viewFileName, data,from,to,subject}) => {
    const transporter = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
          user: "ed2ea5eec56913",
          pass: "22d76aa624c51b"
        }
      });

      ejs.renderFile(`views/${viewFileName}.ejs`, data, async (err, dataString) => {
        const info = await transporter.sendMail({
          from, // sender address
          to, // list of recipients
          subject,
          html: dataString, // HTML body
        });
        return info;
      });
}

module.exports = sendEmail;