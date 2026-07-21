import Image from "next/image";
import classes from "./Welcome.module.css";

export default function Welcome() {
    return (
        <section className={classes["hero-container"]}>
            <div className={`${classes["blob"]} ${classes["blob-1"]}`}></div>
            <div className={`${classes["blob"]} ${classes["blob-2"]}`}></div>
            <div className={`${classes["blob"]} ${classes["blob-3"]}`}></div>
            <div className={`${classes["blob"]} ${classes["blob-4"]}`}></div>
        
            <div className={classes["content-card"]}>
                <div className={classes["text-side"]}>
                    <p className={classes["welcome-tag"]}>welcome</p>
                    <h1 className={classes["title"]}>buying books made easy</h1>
                    <p className={classes["description"]}>
                        Your gateway to endless worlds. Explore our handpicked collection of books that inspire, educate, and entertain.
                    </p>
                    <button className={classes["cta-button"]}>Explore Collection</button>
                </div>

                <div className={classes["image-wrapper"]}>
                    <Image
                        src="/Images/books.jpg"
                        alt="books"
                        width={320}
                        height={320}
                        className={classes["hero-image"]}
                    />
                </div>
            </div>
        </section>
    );
}