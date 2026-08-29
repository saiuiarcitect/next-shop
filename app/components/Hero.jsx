import Image from "next/image";
import Link from "next/link";

export default function Hero({btns, page}) {
  return (
    <section className="hero">
      <div className="heroContent">
        <div className="heroText">
          {page == "home" && <span className="badge">NEW COLLECTION</span> }
          { page == "home" ? 
          (<h1>
            Find Everything
            <br />
            You Love in One Place
          </h1>) : (<h1>
            Discover Products
            <br />
            That Fit Your Lifestyle
          </h1>)
          }
          
          <p>
            Discover amazing products, unbeatable deals,
            and a seamless shopping experience.
          </p>
        { btns &&
          (<><div className="heroButtons">
            <Link href="/products" className="primaryButton">
              Shop Now →
            </Link>
            <Link href="/products" className="secondaryButton">
              Explore Products
            </Link>
          </div>
          <div className="heroFeatures">
            <div>
              <span>🚚</span>
              <div>
                <strong>Free Shipping</strong>
                <p>On orders above ₹999</p>
              </div>
            </div>
            <div>
              <span>🔒</span>
              <div>
                <strong>Secure Payment</strong>
                <p>100% secure checkout</p>
              </div>
            </div>
            <div>
              <span>🎧</span>
              <div>
                <strong>24/7 Support</strong>
                <p>We're here to help</p>
              </div>
            </div>
          </div>
        </>)}
        </div>
        <div className="heroImage">
          <Image
            src="/hero_products.png"
            alt="Featured products"
            width={700}
            height={500}
            priority
          />
        </div>
      </div>
    </section>
  );
}