import { FeatureItem } from "../components/FeatureItem"

function Home() {

    const featureData = [
        {
            img: "/img/icon-chat.png",
            imgAlt: "Chat Icon",
            title: "You are our #1 priority",
            text: "Need to talk to a representative? You can get in touch through our 24/7 chat or through a phone call in less than 5 minutes."
        },
        {
            img: "/img/icon-money.png",
            imgAlt: "Money Icon",
            title: "More savings means higher rates",
            text: "The more you save with us, the higher your interest rate will be!"
        },
        {
            img: "/img/icon-security.png",
            imgAlt: "Security Icon",
            title: "Security you can trust",
            text: "We use top of the line encryption to make sure your data and money is always safe."
        },
    ]

    const featureDisplay = featureData.map((feature) => {
        return (
            <FeatureItem 
                key={feature.title}
                img={feature.img}
                imgAlt={feature.imgAlt}
                title={feature.title}
                text={feature.text}
            />
        )
    })

    return (
        <main>
            <div className="hero">
                <section className="hero-content">
                    <h2 className="sr-only">Promoted Content</h2>
                    <p className="subtitle">No fees.</p>
                    <p className="subtitle">No minimum deposit.</p>
                    <p className="subtitle">High interest rates.</p>
                    <p className="text">
                        Open a savings account with Argent Bank today!
                    </p>
                </section>
            </div>

            <section className="features">
                <h2 className="sr-only">Features</h2>
                {featureDisplay}
            </section>
        </main>
    )
}

export default Home