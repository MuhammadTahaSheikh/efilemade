import React from "react";
import { Box } from '@mui/material';
import "./aboutUsAll.css";
import { Header, Footer, FeaturesSection, NavbarAll, ParallaxHero } from '../landing';

const AboutUsAll = () => {
  return (
    
    <Box className="landing-page">
     <NavbarAll />
      
      <div className="aboutus-wrapper">
        <section className="aboutus-hero">
         
          <h1>ABOUT US</h1>
          <div className="aboutus-arrow"></div>
        </section>

        <section className="aboutus-content">
          <h2>WHAT IS EFILEMADEEASY</h2>
          <p>
            eFileMadeEasy is an eFiling service that automates efiling pleadings. That's it. 
            We do one thing and we do it better than anyone else, we efile your pleadings. 
            We do it better, we do it faster, and we SAVE YOU MONEY! It really is that simple. 
            eFileMadeEasy, a certified Veteran Owned Small Business, is made for the sole practitioner 
            who files 20 pleadings a month and for the firm that files thousands of pleadings a day.
          </p>

          <p>
            Our entire focus is implementing systems to streamline the entire document creation and production 
            process for eFiling. We have dozens of methods available to assist with this purpose; from API 
            integration to simple drag and drop. Batch processing allows firms to mass merge and file hundreds, 
            or thousands of pleadings in seconds.
          </p>

          <p>
            eFiling is a well known, "pinch point" in the litigation process. If staff is out, or there is staff 
            turnover, the process slows down. Pleadings sit waiting to be efiled while time continues to run. 
            Miss a deadline and spend time preparing a good cause motion, all at your expense. All of those 
            concerns are gone with our service.
          </p>

          <p>
            eFileMadeEasy integrates directly with Microsoft Word and Adobe Acrobat. Simply create your document 
            in Word, click the eFileMadeEasy button, and that's it! Your document is prepared and filed in accordance 
            with every rule of your State Efiling Portal and rules. But that's not all. The file is emailed according 
            the rules to all appropriate parties, and you get confirmation that the document was filed. It couldn't be 
            any easier.
          </p>

          <p>
            Need to drop large amounts of data, eFileMadeEasy has robust features for high volume firms. Whether it's 
            API, FTP, WebDav or other methods, we have it built in.
          </p>

          <p>
            All data is secure and encrypted both at rest and in transit. All data centers, servers, offices and staff 
            are located in the United States. Nothing is offshored, ever. eFileMadeEasy undergoes several audits by 
            banks, clients, and third parties on an annual basis to meet all compliance standards.
          </p>

          <p>
            Everything we do is centered on saving time, streamlining daily activities, and making sure that every step 
            is in compliance with the rules that govern our profession.
          </p>
        </section>
      </div>

      <ParallaxHero 
        title="THE NEW WAY TO EFILE"
        subtitle="Time is money. This statement is particularly true in the practice of law. Saving time is the centerpiece of eFileMadeEasy."
        highlight="EFILE"
        buttonText="Get Started"
        onClick={() => console.log('Get Started clicked')}
      />
      <FeaturesSection />
      <Footer />
    </Box>
  );
};

export default AboutUsAll;
