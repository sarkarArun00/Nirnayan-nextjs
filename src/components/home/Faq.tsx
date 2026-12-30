import React from 'react';
import styles from './Faq.module.css';

function Faq() {
  return (
    <>
      <div className={styles.download_wrap}>
        <div className="container">
          <div className={styles.inn}>
            <div className={styles.text_block}>
              <h3>Trusted by the</h3>
              <h2>100 million's users</h2>
              <h4>Top Rated Healthcare App</h4>
              <div className={styles.app_store_btn}>
                <button><img src="/assets/images/play-store.png" alt="" /></button>
                <button><img src="/assets/images/app-store.png" alt="" /></button>
              </div>
            </div>
            <div className={styles.img_block}>
              <img src="/assets/images/download-img.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.faq_section}>
        <div className="container">
          <div className={`top-title ${styles.top_title}`}>
            <div className="left-pnl">
              <h2>Frequently Asked Questions (FAQs) </h2>
              <p>Have any queries? Let's solve them</p>
            </div>
            <button className="expand-btn">
              <span className="icon">
                {/* <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg> */}
                <img src="/assets/images/exp-btn.svg" alt="" />
              </span>
              <span className="btn-text">View More</span>
            </button>
          </div>

          <div className="accordion" id="faqAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne"
                  aria-expanded="true" aria-controls="collapseOne">
                  What is Nirnayan Health Care?
                </button>
              </h2>
              <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne"
                data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  <p>
                    Nirnayan Healthcare is a NABL-accredited pathology laboratory with locations across Kolkata, Siliguri, and Patna. Established in 2019, it is committed to advancing healthcare through state-of-the-art healthcare infrastructure, innovative pathology solutions, and accurate, reliable healthcare services. 
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                  Where is Nirnayan Health Care located?
                </button>

              </h2>

              <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo"
                data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  <p>
                    Nirnayan Healthcare, the best lab chain is situated in Kolkata, Siliguri, Patna, Durgapur, & Berhampore, delivering comprehensive healthcare services across Eastern India. 
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                  data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                  What type of diagnostic test does Nirnayan Health Care provide?
                </button>
              </h2>

              <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree"
                data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  <p>
                    Nirnayan Healthcare offers a wide range of blood, urine, and stool tests, along with genetics and genomics testing, as well as various cancer screenings and biopsies.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFour">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                  data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                  How many types of Tests does Nirnayan Health Care provide?
                </button>
              </h2>

              <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour"
                data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  <p>
                    Nirnayan Healthcare, a NABL-accredited pathology lab in Kolkata, offers 4,000+ diagnostic tests, ranging from routine blood tests and preventive health checkups to specialised and super-specialised investigations, including Genetics & Genomics, Molecular Pathology, Histopathology, and Flow Cytometry. 
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center is-exp-btn">
            <button className='exp-btn'>Explore More <img src="/assets/images/exp-btn.svg" alt="" /></button>
          </div>

          <div className={styles.questaions}>
            <div className={styles.text_block}>
              <h2>Still Have Question</h2>
              <p>Can’t find the answer you’re looking for? Please chat to our friendly team</p>
            </div>
            <button className="cmn_btn">Get In Touch</button>
            <img src="/assets/images/faq-icon.png" alt="" />
          </div>
        </div>
      </div>
    </>
  )
}

export default Faq