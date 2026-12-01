
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="not-found-page">
            <div className="not-found-content position-relative">
                <div className="d-flex align-items-center justify-content-center mb-5 inner-sec">
                    <span>4</span>
                    <img src="/assets/images/dna.svg" alt="" />
                    <span>4</span>
                </div>
                <img className="img-tube" src="/assets/images/broken-test.svg" alt="" />
                <h2>Oops!</h2>
                <p>We can’t seem to find the page you’re looking for</p>
                <Link href="/" className="sec_btn">
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
