import React from "react";
function Footer() {
  return (
    <footer className="border-top" style={{ backgroundColor: "#fbfbfb" }}>
      <div className="container  ">
        <div className="row mb-3 mt-4 footer-links">
          <div className="col">
            <img src="media/images/logo.svg" style={{ width: "50%" }} />
            <p className="text-muted mt-2">
              © 2010 - 2025, Zerodha Broking Ltd. <br />
              All rights reserved.
            </p>
          </div>
          <div className="col ">
            <p className="fs-4">Company</p>
            <a href="">About</a>
            <br />
            <a href="">Products</a>
            <br />
            <a href="">Pricing</a>
            <br />
            <a href="">Referral programme</a>
            <br />
            <a href="">Careers</a>
            <br />
            <a href="">Zerodha.tech</a>
            <br />
            <a href="">Press & media</a>
            <br />
            <a href="">Zerodha cares (CSR)</a>
            <br />
          </div>
          <div className="col">
            <p className="fs-4">Support</p>
            <a href="">Contact</a>
            <br />
            <a href="">Support portal</a>
            <br />
            <a href="">Z-Connect blog</a>
            <br />
            <a href="">List of charges</a>
            <br />
            <a href="">Downloads & resources</a>
            <br />
          </div>
          <div className="col">
            <p className="fs-4">Account</p>
            <a href="">Open an account</a>
            <br />
            <a href="">Fund transfer</a>
            <br />
            <a href="">60 day challenge</a>
            <br />
          </div>
        </div>
        <div className="mt-2 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE, BSE​ &amp;​ MCX &ndash; SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Zerodha Broking Ltd. &ndash; SEBI Registration no.:
            IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154,
            4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar
            4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints
            pertaining to securities broking please write to&nbsp;
            <a href="mailto:complaints@zerodha.com">complaints@zerodha.com</a>,
            for DP related to&nbsp;
            <a href="mailto:dp@zerodha.com">dp@zerodha.com</a>. Please ensure
            you carefully read the Risk Disclosure Document as prescribed by
            SEBI | ICF
          </p>
          <p>
            Procedure to file a complaint on&nbsp;
            <a
              href="https://scores.sebi.gov.in/"
              target="_blank"
              rel="nofollow noopener"
            >
              SEBI SCORES
            </a>
            : Register on SCORES portal. Mandatory details for filing complaints
            on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:
            Effective Communication, Speedy redressal of the grievances
          </p>
          <p>
            <a
              href="https://smartodr.in/"
              target="_blank"
              rel="nofollow noopener"
            >
              Smart Online Dispute Resolution
            </a>
            &nbsp;|&nbsp;
            <a
              href="https://zerodha-common.s3.ap-south-1.amazonaws.com/Downloads-and-resources/Smart%20ODR%20info.pdf"
              target="_blank"
              rel="noopener"
            >
              Grievances Redressal Mechanism
            </a>
          </p>
          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p>
            Attention investors: 1) Stock brokers can accept securities as
            margins from clients only by way of pledge in the depository system
            w.e.f September 01, 2020. 2) Update your e-mail and phone number
            with your stock broker / depository participant and receive OTP
            directly from depository on your e-mail and/or mobile number to
            create pledge. 3) Check your securities / MF / bonds in the
            consolidated account statement issued by NSDL/CDSL every month.
          </p>
          <p>
            India's largest broker based on networth as per NSE.&nbsp;
            <a
              href="https://enit.nseindia.com/MemDirWeb/brokerDetailPage_Beta?memID=2516&amp;h_MemType=members&amp;memName=ZERODHA%20BROKING%20LIMITED"
              target="_blank"
              rel="nofollow noopener"
            >
              NSE broker factsheet
            </a>
          </p>
          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services,
            please&nbsp;
            <a href="https://support.zerodha.com/category/your-zerodha-account/your-profile/ticket-creation/articles/how-do-i-place-a-complaint-at-zerodha">
              create a ticket here
            </a>
            .
          </p>
          <p>
            *Customers availing insurance advisory services offered by Ditto
            (Tacterial Consulting Private Limited | IRDAI Registered Corporate
            Agent (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR, or
            arbitration mechanism for such products.
          </p>
        </div>
        <div className="footer-links d-flex justify-content-center gap-4 mt-2 mb-3">
          <a href="">NSE </a>
          <a href="">BSE </a>
          <a href="">MCX </a>
          <a href="">Terms & conditions </a>
          <a href="">Policies & procedures </a>
          <a href="">Privacy policy </a>
          <a href="">Disclosure For investor's attention </a>
          <a href="">Investor charter</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
