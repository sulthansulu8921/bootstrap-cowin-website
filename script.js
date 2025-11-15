// array of question and answer for accordion
const faqs = [
  // Registration Tab
  {
    id: 1,
    tab: "Registration",
    question: "Where can I register for COVID-19 vaccination?",
    answer:
      'You can open the <a href="https://www.cowin.gov.in/" target="_blank">Co-WIN</a> portal and click on the “Register/Sign In” tab to register for COVID-19 vaccination.<br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/BannerImage.png" class="img-fluid">',
  },
  {
    id: 2,
    tab: "Registration",
    question:
      "Is there a mobile app that needs to be installed to register for vaccination?",
    answer:
      'There is no authorised mobile app for registering for vaccination in India except Aarogya Setu and Umang Apps. You need to log into the <a href="https://www.cowin.gov.in/" target="_blank">Co-WIN</a> portal. Alternatively, registration can also be done through Aarogya Setu or Umang apps.',
  },
  {
    id: 3,
    tab: "Registration",
    question:
      "Which age groups can register for vaccination on the Co-WIN portal?",
    answer:
      "All beneficiaries who have completed 12 years of age and above on the day of registration (birth year 2011 or earlier) can register for vaccination.",
  },
  {
    id: 4,
    tab: "Registration",
    question:
      "Is online registration mandatory for COVID-19 vaccination?",
    answer:
      "No, vaccination centers provide for a limited number of on-spot registration slots. Beneficiaries can register online or walk-in to vaccination centers. Online registration is recommended for a hassle-free experience.",
  },
  {
    id: 5,
    tab: "Registration",
    question:
      "How many people can be registered in the Co-WIN portal through one mobile number?",
    answer:
      "Up to 6 people can be registered for vaccination using the same mobile number.",
  },
  {
    id: 6,
    tab: "Registration",
    question:
      "How can beneficiaries with no access to smart phones, computers or internet manage online registration?",
    answer:
      "Up to 6 people can be registered for vaccination using the same mobile number. Beneficiaries can take help from friends or family for online registration.",
  },
  {
    id: 7,
    tab: "Registration",
    question: "Can I register for vaccination without Aadhaar card?",
    answer: `
      Yes, if you are 18 years or older (birth year 2005 or earlier), you can register on Co-WIN portal using any of the following ID proofs:
      <ul>
        <li>AADHAAR Card</li>
        <li>Driving License</li>
        <li>PAN Card</li>
        <li>Passport</li>
        <li>Pension Passbook</li>
        <li>NPR Smart Card</li>
        <li>Voter ID (EPIC)</li>
        <li>Unique Disability Identification Card (UDID)</li>
        <li>Ration Card with Photo</li>
      </ul>
      If you are 12 years and above but below 18 years old (birth year 2006–2011), you can register using:
      <ul>
        <li>AADHAAR Card</li>
        <li>PAN Card</li>
        <li>Passport</li>
        <li>Unique Disability Identification Card (UDID)</li>
        <li>Ration Card with Photo</li>
        <li>Student Photo ID card</li>
      </ul>
    `,
  },
  {
    id: 8,
    tab: "Registration",
    question: "Is there any registration charge to be paid?",
    answer: "No, there is no registration charge.",
  },
  {
    id: 9,
    tab: "Registration",
    question:
      "Is it necessary to register again for 2nd dose or Precaution dose?",
    answer:
      "No, registration is required only once to create a beneficiary account on Co-WIN. Thereafter, appointments can be booked online or onsite. It is recommended to register only once using an active mobile number.",
  },

  // Vaccination Schedules Tab
  {
    id: 10,
    tab: "Vaccination Schedules",
    question: "What are vaccination schedules?",
    answer:
      "Vaccination sessions timetables for various centers are published by district administrators and site managers. Co-WIN offers services “Anytime” and “Anywhere” subject to eligibility. All published sessions are visible to beneficiaries for booking as per choice and convenience.",
  },
  {
    id: 11,
    tab: "Vaccination Schedules",
    question: "How can I find the nearest vaccination center?",
    answer:
      'You can search the Co-WIN portal (or Aarogya Setu / Umang) for the nearest vaccination center using Map, PIN code, or by selecting State and District. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/vaccinecenter.png" class="img-fluid">',
  },
  {
    id: 12,
    tab: "Vaccination Schedules",
    question:
      "What information is available regarding the vaccination schedules on Co-WIN?",
    answer:
      'The list of centers and sessions published for each center on various dates is displayed on screen. The number of slots available in each session is also shown. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image1.png" class="img-fluid">',
  },
  {
    id: 13,
    tab: "Vaccination Schedules",
    question:
      "What information is available in the published vaccination sessions?",
    answer:
      'For each vaccination session, the following is displayed:<ul><li>Name of vaccination center</li><li>Address</li><li>Date of session</li><li>Vaccine type</li><li>Age bracket</li><li>Whether “free” or “paid”</li><li>If paid, rate per dose</li><li>Vaccine dose number (only for eligible doses)</li><li>Number of slots available</li></ul><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image3.png" class="img-fluid">',
  },
  {
    id: 14,
    tab: "Vaccination Schedules",
    question:
      "This appears to be too much information, how can I shortlist the sessions as per my preferences?",
    answer:
      'Use filters and browsing options to locate centers and sessions for desired date and vaccine (subject to eligibility and availability). <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image4.png" class="img-fluid">',
  },
  {
    id: 15,
    tab: "Vaccination Schedules",
    question:
      "What to do if slots are not available in my preferred vaccination center on my preferred date?",
    answer:
      'If slots are unavailable, try scheduling in other nearby centers or on different dates. The portal allows searching centers using PIN code and District. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image5.png" class="img-fluid">',
  },
  {
    id: 16,
    tab: "Vaccination Schedules",
    question:
      "What to do if the vaccination schedule is blank or lists very few sessions for dates of my convenience or eligibility?",
    answer:
      "It is possible that no nearby facility has published their vaccination program yet. Wait until centers are onboarded and start services. Schedules are published by District Administrators (government centers) and Site Managers (private centers). Check again later for updated schedules.",
  },
  {
    id: 17,
    tab: "Vaccination Schedules",
    question: "When are the vaccination schedules published?",
    answer:
      "Vaccination sessions are published on Co-WIN at 8:00 am, 12:00 pm, 4:00 pm, and 8:00 pm daily.",
  },
  {
    id: 18,
    tab: "Scheduling Appointment - General",
    question: "Can I get vaccination without appointment?",
    answer:
      "Appointments for vaccination can be taken either in online or onsite mode. Vaccination is recorded only after appointment.",
  },
  {
    id: 19,
    tab: "Scheduling Appointment - General",
    question: "Can I book an online appointment for vaccination?",
    answer:
      "Yes, you can book appointment for vaccination through Co-WIN portal (www.cowin.gov.in) or through the Aarogya Setu App, after signing in through your registered mobile number. The persons who are partially vaccinated outside country, need to get vaccination in onsite mode only.",
  },
  {
    id: 20,
    tab: "Scheduling Appointment - General",
    question:
      "Can I check the vaccine being administered at each vaccination center?",
    answer:
      "Yes, while scheduling an appointment for vaccination, the system will show vaccination center names along with the name of the vaccine that will be administered.",
  },
  {
    id: 21,
    tab: "Scheduling Appointment - General",
    question:
      "Which vaccines can I choose while booking appointment for vaccination?",
    answer: "You can choose from the available vaccines at your chosen center. The choice of vaccine for Dose 1 is flexible, but Dose 2 and Precaution Dose must adhere to the recommended mix-and-match guidelines.",
  },
  {
    id: 22,
    tab: "Scheduling Appointment - General",
    question: "How do I book a slot online?",
    answer: "After logging in to the Co-WIN portal with your registered mobile number and OTP, navigate to the dashboard. Select 'Schedule Appointment', search by PIN Code or District, and click on a date/center with available slots to book.",
  },
  {
    id: 23,
    tab: "Scheduling Appointment - General",
    question: "How do I know that my appointment is successfully booked?",
    answer: "Upon successful booking, an appointment confirmation page will be displayed, and a confirmation SMS will be sent to your registered mobile number. You can also download your appointment slip from the dashboard.",
  },
  {
    id: 24,
    tab: "Scheduling Appointment - General",
    question: "Can I download appointment slip?",
    answer: "Yes, you can download the appointment slip from the 'Account Details' section on the Co-WIN dashboard after a successful booking.",
  },
  {
    id: 25,
    tab: "Scheduling Appointment - General",
    question:
      "What if I cannot go for vaccination on the date of appointment? Can I reschedule my appointment?",
    answer: "Yes, you can reschedule your appointment at any time before the scheduled vaccination date through the Co-WIN portal.",
  },
  {
    id: 26,
    tab: "Scheduling Appointment - General",
    question: "Do I have an option for cancellation of appointment?",
    answer: "Yes, you can cancel your appointment on the Co-WIN portal, which will free up the slot for other beneficiaries.",
  },
  {
    id: 27,
    tab: "Scheduling Appointment - General",
    question:
      "Where will I receive confirmation of date and time of vaccination?",
    answer: "Confirmation will be sent via SMS to your registered mobile number and is available on the Co-WIN dashboard.",
  },
  {
    id: 28,
    tab: "Scheduling Appointment - General",
    question: "How to look for available slots for 1st dose?",
    answer: "You can search for 1st dose slots on the Co-WIN portal homepage by entering your PIN code or selecting your State and District.",
  },
  {
    id: 29,
    tab: "Scheduling Appointment - General",
    question: "Is it necessary to take 2nd dose of vaccination?",
    answer:
      "Yes, it is recommended that both doses of vaccine should be taken for realizing the full benefit of vaccination. Both doses must be of the same vaccine type.",
  },
  {
    id: 30,
    tab: "Scheduling Appointment - General",
    question: "When should I take the 2nd dose of vaccination?",
    answer:
      "It is recommended that the 2nd dose of COVAXIN should be administered in the interval of 28 to 42 days after the 1st dose. The 2nd dose of COVISHIELD should be administered in the interval of 84 to 112 days after the 1st dose. Other vaccines have their own prescribed intervals.",
  },
  {
    id: 31,
    tab: "Scheduling Appointment - General",
    question:
      "Will my 2nd dose appointment be automatically scheduled by Co-WIN system?",
    answer: "No, appointments are not automatically scheduled. You must log in to the Co-WIN portal to manually schedule your 2nd dose after the minimum required interval is met.",
  },
  {
    id: 32,
    tab: "Scheduling Appointment - General",
    question: "How to book an appointment for 2nd dose?",
    answer: "Log in to your Co-WIN account. The dashboard will show your eligibility. Click the 'Schedule' button next to your name and proceed to search and book an available slot.",
  },
  {
    id: 33,
    tab: "Scheduling Appointment - General",
    question:
      "I have taken the first dose of COVID Vaccination through on-spot registration. When I tried to book a second dose online, it asked me to schedule an appointment for the first dose. What to do?",
    answer:
      "Please ensure that you are signed in using the same mobile number through which you registered for your 1st dose. In such a case your first dose record will be visible on your dashboard and you can proceed to book the appointment for 2nd dose.",
  },
  {
    id: 34,
    tab: "Scheduling Appointment - General",
    question: "Who are eligible for Precaution dose?",
    answer: "All citizens aged 18 years and above who have completed 6 months (26 weeks) after their 2nd dose are eligible for a Precaution dose.",
  },
  {
    id: 35,
    tab: "Scheduling Appointment - General",
    question: "How do I know if I am eligible for Precaution dose?",
    answer: "After logging in to your Co-WIN account, the dashboard will automatically display your eligibility for the Precaution dose based on the date of your 2nd dose.",
  },
  {
    id: 36,
    tab: "Scheduling Appointment - General",
    question: "When should Precaution dose will be taken?",
    answer:
      "Precaution dose should be taken at least 6 months (26 weeks) after the date of 2nd dose. Citizens aged 18 years and more can take precaution dose at any Government or Private vaccination center.",
  },
  {
    id: 37,
    tab: "Scheduling Appointment - General",
    question:
      "Which vaccine should I get if I am eligible for Precaution dose?",
    answer:
      "If you received COVISHIELD earlier, you can get Precaution dose of COVISHIELD, CORBEVAX, iNCOVACC, Covovax, or GEMCOVAC-OM. If you received COVAXIN earlier, you can get Precaution dose of COVAXIN, CORBEVAX, iNCOVACC, Covovax, or GEMCOVAC-OM. If you received SPUTNIK V earlier, you should get SPUTNIK V.",
  },
  {
    id: 38,
    tab: "Scheduling Appointment - General",
    question: "Where can I get Precaution dose?",
    answer:
      "Citizens aged 18 years and more can take precaution dose at any Government or Private vaccination center in all States/UTs.",
  },
  {
    id: 39,
    tab: "Scheduling Appointment - General",
    question: "Do I require new registration for Precaution dose?",
    answer:
      "No new registration is required. If you are fully vaccinated (two doses) and already registered on Co-WIN, precaution dose can be administered through the same account.",
  },
  {
    id: 40,
    tab: "Scheduling Appointment - General",
    question: "How do I book my Precaution dose?",
    answer: "Log in to your Co-WIN account. If eligible, the dashboard will display a 'Schedule Precaution Dose' button. Click it and proceed to search and book an available slot.",
  },
  {
    id: 41,
    tab: "Scheduling Appointment - General",
    question:
      "I am 18+ years old, and I wish to take one additional dose or Precaution Dose. How should I get it?",
    answer:
      "If you are aged 18 years or more and fully vaccinated with 2 doses and have completed 6 months after the 2nd dose, you are eligible for precaution dose at Government or Private CVCs.",
  },
  {
    id: 42,
    tab: "Scheduling Appointment - General",
    question:
      "I am 60 years old and have one or more co-morbidity conditions. Do I need to submit any certificate or doctor’s advice proof at the time of taking Precaution dose?",
    answer:
      "No, you are not required to submit any proof of co-morbidity or doctor’s advice at the time of taking precaution dose.",
  },
  {
    id: 43,
    tab: "Scheduling Appointment - General",
    question:
      "What should I do, if I am eligible for Precaution dose but unable to book online appointment for same?",
    answer: "You can opt for the walk-in facility at your nearest vaccination center for the Precaution dose.",
  },
  {
    id: 44,
    tab: "Scheduling Appointment - General",
    question:
      "What should I do if vaccination date is showing incorrectly on the vaccination certificate and I am not able to get vaccinated for my next dose as it is showing incorrect vaccination date?",
    answer:
      "For corrections in vaccination date, please see question 67 on the Co-WIN FAQ page.",
  },
  {
    id: 45,
    tab: "Vaccination",
    question: "Is vaccination free at all vaccination centers?",
    answer:
      "No, currently, vaccination is free at Government hospitals. In private facilities, vaccination is priced with ceiling limits at INR 386.25 for Covishield, Covaxin & Covovax, INR 1145 for Sputnik V, INR 400 for Corbevax, INR 859 for ZyCOV-D, INR 654 for GEMCOVAC, INR 990 for iNCOVACC and INR 2299 for GEMCOVAC®-OM.",
  },
  {
    id: 46,
    tab: "Vaccination",
    question: "Can I check the price of the vaccine?",
    answer:
      'Yes, the System will show the price of the vaccine below the name of the vaccination center at the time of scheduling an appointment. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image19.png" class="img-fluid">',
  },
  {
    id: 47,
    tab: "Vaccination",
    question: "Can I choose the vaccine?",
    answer:
      "System will show the vaccine, and the beneficiary can choose the vaccine being administered only at the time of the 1st dose in each vaccination center. Beneficiary can choose the vaccination center as per their choice of vaccine being administered. Beneficiaries aged 18 years & above are eligible for COVISHIELD, COVAXIN, SPUTNIK V, CORBEVAX, COVOVAX, GEMCOVAC or iNCOVACC. Beneficiaries aged 15–17 years are eligible for COVAXIN, CORBEVAX, COVOVAX or ZyCOV-D. Beneficiaries aged 12–14 years are eligible for CORBEVAX, COVOVAX or ZyCOV-D.",
  },
  {
    id: 48,
    tab: "Vaccination",
    question:
      "What precautions should I take at the time of 2nd dose vaccination?",
    answer:
      "The Vaccination Centers must ensure that the 2nd dose is of the same vaccine as the 1st, and that the minimum interval is met: 28 days for COVAXIN, 84 for COVISHIELD, 21 for SPUTNIK V, 28 for CORBEVAX, 21 for COVOVAX, 28 for ZyCOV-D, GEMCOVAC, and iNCOVACC. You should provide correct information about the vaccine and carry your 1st dose certificate.",
  },
  {
    id: 49,
    tab: "Vaccination",
    question:
      "Can I get vaccinated with 2nd dose or Precaution dose in a different State/District?",
    answer:
      "Yes, you can get vaccinated in any State or District, provided the selected center offers the same vaccine as your 1st dose.",
  },
  {
    id: 50,
    tab: "Vaccination",
    question:
      "What precautions should I take at the time of Precaution dose vaccination?",
    answer:
      "The Vaccination Centers must ensure that the 2nd dose was administered at least 6 months (26 weeks) earlier. You should provide correct details of your vaccine and date of 2nd dose, and carry your certificate issued after the second dose.",
  },
  {
    id: 51,
    tab: "Vaccination",
    question: "Which documents should I carry with me for vaccination?",
    answer:
      "You should carry your identity proof specified during registration on Co-WIN, along with a printout/screenshot of your appointment slip and your previous vaccination certificate, if any.",
  },
  {
    id: 52,
    tab: "Vaccination",
    question:
      "What is the 4-digit secret code on the Account Details page of self-registration portal on Co-WIN?",
    answer:
      'At the time of vaccination, you may be asked for the 4-digit secret code. This ensures that the rightful beneficiary receives the dose. The secret code is also printed on the appointment slip. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image20.png" class="img-fluid">',
  },
  {
    id: 53,
    tab: "Vaccination",
    question:
      "How do I know if my vaccination detail has been correctly recorded in the system?",
    answer:
      "A confirmation SMS is sent to your registered mobile number on successful vaccination recording. Your vaccination certificate is generated with dose details — please verify them. If you don’t receive the SMS, contact the vaccination team or center in charge immediately.",
  },
  {
    id: 54,
    tab: "Vaccination",
    question:
      "I have not registered online but not taken a vaccine, but still I received a Text SMS informing that you have been vaccinated successfully. Why so & what should I do?",
    answer:
      "This may happen due to an inadvertent data entry error. You can correct your vaccination status through the ‘Raise an Issue’ option in your Co-WIN account. Once updated, you can take your due vaccine dose at the nearest vaccination center as per standard guidelines.",
  },
  {
    id: 55,
    tab: "Vaccination Taken Outside Country",
    question:
      "Can a person (Indian or Foreign nationals) who has been previously vaccinated outside India, take COVID-19 vaccine in India?",
    answer:
      "Yes, persons (Indian or Foreign nationals) who have been partially vaccinated outside India and are willing to receive the remaining due dose (2nd Dose or Precaution dose) in India can take any of the available COVID-19 vaccines under the National COVID-19 Vaccination Programme, based on age-wise criteria.",
  },
  {
    id: 56,
    tab: "Vaccination Taken Outside Country",
    question:
      "How to take COVID-19 vaccine in India by a person (Indian or Foreign national) who has been previously vaccinated outside India?",
    answer:
      "A person (Indian or Foreign national) who has been partially vaccinated outside India can visit any Government or Private COVID-19 Vaccination Center in India and inform the vaccinator about the vaccine dose and date of vaccination taken outside India along with proof. The vaccinator will register such persons on Co-WIN, update their vaccination details, and administer the next due dose (2nd or Precaution dose) from available domestic vaccines. A certificate will be generated upon successful vaccination.",
  },
  {
    id: 57,
    tab: "Vaccination Taken Outside Country",
    question:
      "Can persons (Indian or Foreign nationals) who have been previously vaccinated outside India register themselves and take an online appointment for vaccination?",
    answer:
      "No, persons (Indian or Foreign nationals) who have been partially vaccinated outside India should not register themselves on Co-WIN or take an online appointment. This facility is currently available in on-site mode only. Such persons should visit a Government or Private COVID-19 Vaccination Center in India to take the next due dose (2nd or Precaution dose).",
  },
  {
    id: 58,
    tab: "Vaccination Taken Outside Country",
    question:
      "What is the dose interval in India for persons (Indian or Foreign nationals) who have been previously vaccinated outside India?",
    answer:
      "For persons (Indian or Foreign nationals) previously vaccinated outside India, the 2nd dose can be administered at an interval of 4–6 weeks (28–42 days from the 1st dose) and the Precaution dose after 26 weeks (182 days from the 2nd dose) at all GCVCs and PCVCs.",
  },
  {
    id: 59,
    tab: "Vaccination Taken Outside Country",
    question:
      "What kind of information is to be provided at the Vaccination Center in India?",
    answer:
      "Please carry proof of vaccination taken outside India (for WHO EUL-approved vaccines) along with a prescribed photo ID card (e.g., passport) before visiting the vaccination center. Although registration can be done with an international mobile number, it is recommended to use an Indian mobile number for future access to the account.",
  },
  {
    id: 60,
    tab: "Vaccine Certificate",
    question: "Why do I need a vaccination certificate?",
    answer:
      'A COVID Vaccine Certificate (CVC) issued by the government offers assurance on vaccination details, type of vaccine used, and next due date. It also acts as proof for travel or other official requirements. Certificates can be verified via <a href="https://verify.cowin.gov.in/" target="_blank">verify.cowin.gov.in</a> using the QR code.',
  },
  {
    id: 61,
    tab: "Vaccine Certificate",
    question:
      "Who is responsible for providing the vaccination certificate?",
    answer:
      "The Vaccination Center is responsible for generating and providing a printed copy of your certificate post vaccination. For private hospitals, charges for the printed certificate are included in the vaccination service fee.",
  },
  {
    id: 62,
    tab: "Vaccine Certificate",
    question: "Where can I download vaccination certificate from?",
    answer:
      'You can download your certificate from the <a href="https://www.cowin.gov.in/" target="_blank">Co-WIN portal</a>, Aarogya Setu app, or DigiLocker using the registered mobile number. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image21.png" class="img-fluid">',
  },
  {
    id: 63,
    tab: "Vaccine Certificate",
    question:
      "Can you only access the Co-WIN website and register to get your vaccination certificate a limited number of times in a day?",
    answer:
      "No, there is no limitation on the number of logins. However, repeated incorrect OTP entries trigger a 180-second waiting period before you can request a new OTP.",
  },
  {
    id: 64,
    tab: "Vaccine Certificate",
    question:
      "After trying once do you need to wait a certain amount of time to try again?",
    answer:
      "If you enter the wrong OTP three times, you must refresh the browser and log in again with your mobile number and a new OTP.",
  },
  {
    id: 65,
    tab: "Vaccine Certificate",
    question:
      "How can I access COVID Vaccination Certificate from DigiLocker?",
    answer:
      'In DigiLocker, go to “Ministry of Health and Family Welfare” under the Health category, then click on “COVID Vaccine Certificate” and enter your Beneficiary Reference ID. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image22.png" class="img-fluid"><br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image23.png" class="img-fluid">',
  },
  {
    id: 66,
    tab: "Vaccine Certificate",
    question:
      "My vaccination certificate is generated even if I have not been vaccinated, can it be cancelled?",
    answer:
      "Yes, you can revoke your vaccination status using the ‘Raise an Issue’ option in your Co-WIN account. Once corrected, a new certificate will be issued after valid vaccination.",
  },
  {
    id: 67,
    tab: "Vaccine Certificate",
    question:
      "The vaccination certificate made available to me does not show the correct date on which I have been vaccinated. What is the reason and how to correct it?",
    answer:
      "You can correct vaccination dates using the “Raise an Issue” option under “Vaccination Date Correction.” Provide documentary proof for the correction. The District Immunization Officer will review and resolve the issue. You can track your request status in the “Track Status” tab.",
  },
  {
    id: 68,
    tab: "Vaccine Certificate (International)",
    question: "Why do I need an International Travel Certificate?",
    answer:
      "The International Travel Certificate complies with global travel standards and confirms full vaccination, helping travelers avoid quarantine or testing requirements in some countries.",
  },
  {
    id: 69,
    tab: "Vaccine Certificate (International)",
    question: "Can I apply for an International Travel Certificate?",
    answer:
      "Yes, any individual who has received all required doses can apply for the International Travel Certificate.",
  },
  {
    id: 70,
    tab: "Vaccine Certificate (International)",
    question:
      "Can I travel to all the countries with an International Travel Certificate?",
    answer:
      "Entry requirements differ across countries. Some accept the certificate directly, while others may still require additional test results.",
  },
  {
    id: 71,
    tab: "Vaccine Certificate (International)",
    question:
      "Where can I apply for an International Travel Certificate?",
    answer:
      'Visit <a href="https://www.cowin.gov.in/" target="_blank">www.cowin.gov.in</a>, log in with your registered mobile number, and click on the “International Travel Certificate” tab under Dose 2 details. Enter your date of birth and passport number to submit. You can also use “Raise an Issue” to add passport details. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image24.png" class="img-fluid"><br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image25.png" class="img-fluid"><br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image26.png" class="img-fluid">',
  },
  {
    id: 72,
    tab: "Vaccine Certificate (International)",
    question:
      "Where can I download my International Travel Certificate from?",
    answer:
      'You can download it from the “International Travel Certificate” tab under the “Show Certificate” option for Dose 2 details. <br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image27.png" class="img-fluid">',
  },
  {
    id: 73,
    tab: "Vaccine Certificate (International)",
    question: "When can I download my International Travel Certificate?",
    answer:
      "International Travel Certificates are generated within 2 hours of your request. You can download it after that time.",
  },
  {
    id: 74,
    tab: "Reporting Side Effects",
    question:
      "Whom do I contact in case of side effects from vaccination?",
    answer:
      "If you experience any side effects after COVID-19 vaccination, you can report them on the Co-WIN portal using your registered mobile number.",
  },
  {
    id: 75,
    tab: "Raising Issues",
    question: "Who can raise an issue in the Co-WIN portal?",
    answer:
      "Beneficiaries who have received at least one dose of vaccination can raise an issue in the Co-WIN portal after signing in to their account.",
  },
  {
    id: 76,
    tab: "Raising Issues",
    question: "Where can I raise an issue/query related to Co-WIN?",
    answer:
      'You can sign in to your Co-WIN account and click on the “Raise an Issue” tab on the dashboard.<br><img src="https://prod-cdn.preprod.co-vin.in/assets/images/slot-image28.png" class="img-fluid">',
  },
  {
    id: 77,
    tab: "Raising Issues",
    question:
      "What are the kinds of issues that can be raised on Co-WIN?",
    answer:
      'You can raise the following issues on Co-WIN:<ul><li>Correction in certificate regarding Name, Age, Gender, and Photo ID</li><li>Merging two Dose 1 certificates</li><li>Add passport details to vaccination certificate</li><li>Report an unknown member registered to Co-WIN account</li><li>Transfer registered members to another account</li><li>Regenerate Final Certificate</li><li>Vaccination date correction</li><li>Revoke Vaccination</li></ul>For detailed guidelines, visit: <a href="https://prod-cdn.preprod.co-vin.in/assets/pdf/Grievance_Guidelines.pdf" target="_blank">Grievance_Guidelines.pdf</a>',
  },
  {
    id: 78,
    tab: "Raising Issues",
    question:
      "How much time does the Co-WIN portal take in issue resolution?",
    answer:
      "All issues raised are usually resolved within 24 hours. You can track your request status under the “Track Request” tab. Revoke vaccination requests may take 3–7 days to process after successful submission.",
  },
  {
    id: 79,
    tab: "Raising Issues",
    question:
      "Where do I raise issues not listed under the categories mentioned above?",
    answer:
      'For issues or grievances not covered under the listed categories, contact:<ul><li>Helpline Number: <a href="tel:+91-11-23978046">+91-11-23978046</a></li><li>Technical Helpline: <a href="tel:0120-4783222">0120-4783222</a></li><li>Email: <a href="mailto:support@cowin.gov.in">support@cowin.gov.in</a></li></ul>',
  },
];

// Get tab elements and structure data for easy access
const tabElements = document.querySelectorAll("#myTabs .nav-link");
const tabNames = Array.from(tabElements).map((tab) => ({
  name: tab.textContent.trim(),
  tabId: tab.getAttribute("href").replace("#", ""),
}));

/**
 * Generates and renders Bootstrap Accordions for each FAQ tab.
 */
const renderAccordions = () => {
  tabNames.forEach(({ name, tabId }) => {
    const tabPane = document.getElementById(tabId);
    if (!tabPane) return;

    // Filter FAQs based on tab name, or get all FAQs for the 'All' tab
    const tabFaqs =
      name === "All"
        ? faqs
        : faqs.filter(
            (faq) =>
              faq.tab.replace(/\s+/g, "").toLowerCase() ===
              name.replace(/\s+/g, "").toLowerCase()
          );

    if (tabFaqs.length === 0) {
      tabPane.innerHTML = `<div>No FAQs available for this tab yet.</div>`;
      return;
    }

    // Generate HTML for each accordion item using map and join for cleaner code
    const accordionItemsHtml = tabFaqs
      .map(
        (faq) => `
        <div class="accordion-item">
          <h2 class="accordion-header">
            <button class="accordion-button collapsed" type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapse${tabId}-${faq.id}">
              <span style="font-weight:500; margin-right:10px;">${faq.id}.</span>
              <span style="font-weight:bold;">${faq.question}</span>
            </button>
          </h2>
          <div id="collapse${tabId}-${faq.id}" class="accordion-collapse collapse"
            data-bs-parent="#accordion${tabId}">
            <div class="accordion-body">
              ${faq.answer}
            </div>
          </div>
        </div>
      `
      )
      .join("");

    // Wrap items in the main accordion container
    tabPane.innerHTML = `<div class="accordion" id="accordion${tabId}">${accordionItemsHtml}</div>`;
  });
};

// Initial rendering of accordions when the DOM is fully loaded
window.addEventListener("DOMContentLoaded", renderAccordions);

